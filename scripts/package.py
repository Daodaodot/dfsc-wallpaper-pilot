"""Create a deterministic plugin ZIP from the file list verified by verify-package.mjs."""
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

source = Path(sys.argv[1]).resolve(strict=True)
manifest = json.loads((source / 'step.plugin.json').read_text(encoding='utf-8'))
plugin = manifest['id']
version = manifest['version']
if source.parent.name != 'plugins' or source.name != plugin or not re.fullmatch(r'[a-z0-9][a-z0-9_-]{0,79}', plugin):
    raise ValueError('Invalid plugin directory')
if not re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?', version):
    raise ValueError('Invalid version')
files = sorted(sys.argv[2:])
if not files or len(files) > 6000:
    raise ValueError('Missing or excessive file list')
output = source.parent.parent / 'release' / f'{plugin}-{version}.zip'
output.parent.mkdir(exist_ok=True)
names = [unicodedata.normalize('NFC', name).casefold() for name in files]
if len(names) != len(set(names)) or names.count('step.plugin.json') != 1:
    raise ValueError('Missing manifest or duplicate path')

with ZipFile(output, 'x', compression=ZIP_DEFLATED, allowZip64=False) as archive:
    for name in files:
        if '\\' in name or ':' in name or any(part in ('', '.', '..') or part.endswith(('.', ' ')) for part in name.split('/')):
            raise ValueError(f'Not a portable path: {name}')
        path = source / name
        if path.resolve(strict=True) != path or not path.is_file():
            raise ValueError(f'Not a regular file: {name}')
        entry = ZipInfo(f'{plugin}/{name}')  # Fixed timestamp for reproducible archives.
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)

with ZipFile(output) as archive:
    expected = [f'{plugin}/{name}' for name in files]
    if archive.namelist() != expected or archive.testzip() is not None:
        raise ValueError('ZIP paths or CRC mismatch')
    for name in files:
        if archive.read(f'{plugin}/{name}') != (source / name).read_bytes():
            raise ValueError(f'ZIP content mismatch: {name}')
if output.stat().st_size > 32 * 1024 * 1024:
    raise ValueError('ZIP exceeds 32 MiB')
print(json.dumps({'path': str(output), 'bytes': output.stat().st_size,
                  'sha256': hashlib.sha256(output.read_bytes()).hexdigest()}))
