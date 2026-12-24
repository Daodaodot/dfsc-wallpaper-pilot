# Wallpaper Engine Pilot

This plugin keeps the original Wallpaper Engine Pilot gallery and Stellar preview UI. Only its host bridge is adapted to the official `appearance.background.apply` capability.

Add the staged directory as a local marketplace, install Wallpaper Engine Pilot, then open its workbench. Scan the library, select a wallpaper, and apply it. DFSC confirms each background change. Restore returns to the previous personal or theme background.

The managed service reads local Steam metadata and named media files. It makes no outbound calls, changes no Steam files, and does not control the Windows desktop. Workshop HTML, applications, and scenes are not executed. Only PNG/JPEG covers and MP4 files up to 256 MiB can be applied directly. MP4s from 256 MiB through 1 GiB show an explicit Compress & apply action; FFmpeg creates a temporary 4K-preserving copy under the same limit before the official offer is requested.

Compressed copies are cached persistently per source path, size, modification time, and encoder version. Unchanged sources reuse the cache, while changed sources invalidate it automatically. The cache is bounded to eight entries and 2 GiB. The panel shows real encoding progress, cache hits, stage text, completion size, and recoverable errors. FFmpeg and ffprobe are auto-detected from PATH and the Windows user/machine PATH registry. Compression accepts clips up to 10 minutes, matching the host limit.

Stellar remains a local live preview and is not applied as a workspace renderer. Plugin backgrounds are temporary: closing the gallery keeps the current background, but stopping or replacing the service, removing the plugin, or exiting DFSC revokes it. Appearance adjustments are kept in memory for the active background and are not persisted per wallpaper.
