# Wallpaper Engine Pilot

This plugin keeps the original Wallpaper Engine Pilot gallery and Stellar preview UI. Only its host bridge is adapted to the official `appearance.background.apply` capability.

Add the staged directory as a local marketplace, install Wallpaper Engine Pilot, then open its workbench. Scan the library, select a wallpaper, and apply it. DFSC confirms each background change. Restore returns to the previous personal or theme background.

The managed service reads local Steam metadata and named media files. It makes no outbound calls, changes no Steam files, and does not control the Windows desktop. Workshop HTML, applications, and scenes are not executed. The scan list only shows applicable images, MP4s, static covers, and the pinned Stellar preview; other incompatible entries are filtered out. Only PNG/JPEG covers and MP4 files up to 256 MiB can be applied directly. MP4s from 256 MiB through 1 GiB use an explicit apply flow that reuses a cached compressed copy when available; otherwise FFmpeg creates a temporary 4K-preserving copy under the same limit before the official offer is requested.

Compressed copies are cached persistently per source path, size, modification time, and encoder version. Unchanged sources reuse the cache, while changed sources invalidate it automatically. The cache is bounded to eight entries and 2 GiB. The panel shows real encoding progress, cache hits, stage text, completion size, and recoverable errors. FFmpeg and ffprobe are auto-detected from PATH and the Windows user/machine PATH registry. Compression accepts clips up to 10 minutes, matching the host limit.

Stellar remains a local live preview and is not applied as a workspace renderer. Plugin backgrounds are temporary: closing the gallery keeps the current background, but stopping or replacing the service, removing the plugin, or exiting DFSC revokes it.

On DFSC 2.0.0-preview.3 and newer, the host remembers Appearance adjustments per plugin installation and exact asset content, so applying the same wallpaper again restores its brightness, zoom, position, and material settings. Older hosts keep adjustments in memory only. Re-encoding or replacing the asset creates a new content key, and clearing plugin background preferences forgets the installation's saved adjustments.
