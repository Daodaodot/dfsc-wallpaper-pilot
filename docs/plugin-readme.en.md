# Wallpaper Engine Pilot

Browse a local Steam Wallpaper Engine library and apply a still image, a static cover, or an MP4 to the DFSC workspace. This is an independent plugin, not the Wallpaper Engine application. It does not change the Windows desktop wallpaper.

## Install and apply

1. Use Windows with Steam, Wallpaper Engine and at least one Workshop or editor project. Wallpaper Engine need not be running. Installing from a Git marketplace requires Git and network access.
2. In DFSC, open Plugins → Marketplace sources and add the local marketplace folder. Install **Wallpaper Engine Pilot** from Discover. If you already use this marketplace, refresh and check for updates instead of adding a duplicate source.
3. Open the workbench from the plugin details or the pinned right panel. Choose **Scan library**, select an item, then choose **Apply MP4** or the corresponding image action. Check the title and format in the DFSC confirmation. Installation alone does not apply a background.
4. Adjust brightness, position, zoom and material in Settings → Appearance. Restore from the workbench or Appearance. No separate Node.js installation, model account, API key or install script is required.

**Compatibility:** DFSC `>=2.0.0-preview.3 <2.0.0`, managed WebUI v1, local ticket authentication and `appearance.background.apply`. The range describes required interfaces, not exhaustive testing. This release targets Windows x64 and was checked on DFSC `2.0.0-preview.7`. Images need a theme with an `image-v1` slot. MP4 requires a built-in theme and a supported video codec. Reduced motion and window visibility can pause or suppress playback.

## Library and media limits

The gallery lists usable images, videos, PNG/JPEG covers and a matching local Stellar Cruise preview. It never runs Workshop HTML, applications or scene scripts, unpacks `.pkg` files, or follows project URLs. The bundled preview supports title visibility and speed only; it is not a workspace renderer.

- PNG/JPEG: up to 12 MiB, subject to native decoding limits.
- MP4: up to 256 MiB directly, at most 4096 pixels per edge, 8,847,360 pixels in total and 10 minutes. Unsupported or damaged files may not play.
- MP4 over 256 MiB through 1 GiB: the plugin first checks the compression cache. On a miss it needs `ffmpeg` and `ffprobe` on PATH, including `libx264`. These tools are not bundled or downloaded automatically. Encoding keeps source resolution and frame rate, uses CRF 22, medium, 16 threads, and copies the first audio track if present. An output above 256 MiB is rejected.
- The cache holds at most 8 files and 2 GiB in `wallpaper-pilot-cache-v1` under the installation's managed WebUI profile. It is keyed by source path, size, timestamps and encoder settings. Reopening the panel can reuse it. A changed source, cache eviction, new profile or reinstall can require another encode. Closing the panel during preparation requests cancellation.

## Temporary backgrounds and saved adjustments

Closing the gallery leaves the applied background in place. Stopping or replacing the service, updating or removing the plugin, or exiting DFSC revokes it. The workbench remembers its revision in page session storage. Its active marker can be stale after a host restart or a background change elsewhere; check Appearance for the host's current state.

The host remembers up to 256 recently edited combinations of plugin installation and exact asset bytes. Only edited fields override personal defaults. Reapplying the same asset requires fresh approval. Re-encoding may produce different bytes. In-place updates keep the installation instance; reinstalling does not inherit its settings. Clear adjustments in the plugin's Permissions tab. Compression caches, appearance adjustments and an active background are separate. DFSC does not automatically restore a plugin wallpaper at launch.

## Privacy, processes and removal

The managed service runs with your Windows user permissions, not in an OS sandbox. It reads local Steam installation metadata, `project.json` and named media, and listens only on `127.0.0.1:47662`. DFSC takes a separate playback snapshot after confirmation. The prompt includes the asset title. Check that you trust the selected media, including any audio.

Compression may run local `reg.exe`, `ffmpeg` and `ffprobe` and consume substantial CPU, RAM and disk space. The plugin does not request GitHub, model or telemetry access and does not send media or project metadata to third parties. Marketplace downloads, host update checks and repository stars are separate DFSC features.

If the list is empty, check Steam app `431960` and editor projects under `projects/myprojects`, then rescan. Projects without usable media are hidden. For compression errors, put both FFmpeg tools on PATH and reopen the workbench. If the port is busy, close the conflicting panel. Restore the background and stop or uninstall the plugin in DFSC when finished. Do not delete Steam originals.

## Credits

Maintained by Daodaodot. Plugin and adapter code, DFSC discovery code and Three.js are MIT licensed. Lucide and Feather-derived icons are ISC/MIT. Stellar Cruise artwork, fallback images, point clouds and marks remain with their respective rights holders. Local wallpapers are not redistributed. See [NOTICE.md](../plugins/dfsc-wallpaper-pilot/NOTICE.md) and the included `licenses` folder.
