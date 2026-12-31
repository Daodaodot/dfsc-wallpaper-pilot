# Wallpaper Engine Pilot

DFSC 的本地 Wallpaper Engine 画廊。扫描 Steam 库，预览图片、MP4 和星辰巡航，通过正式权限 `appearance.background.apply` 申请应用或恢复背景。不会替换 Windows 桌面壁纸。

**0.3.7 投稿准备版**：[插件使用说明](plugins/dfsc-wallpaper-pilot/README.md) · [English](plugins/dfsc-wallpaper-pilot/README.en.md) · [更新记录](CHANGELOG.md) · [许可与素材归属](NOTICE.md)

## 安装与试用

需要 Windows、DFSC `>=2.0.0-preview.3 <2.0.0`、Steam 和本机 Wallpaper Engine 项目。扫描不需要启动 Wallpaper Engine。只有超过 256 MiB 的 MP4 在缓存未命中时才需要另装含 libx264 的 FFmpeg 和 ffprobe。无需给插件配置模型账号。

1. 在 DFSC「插件 → 市场来源」添加**仓库根目录**（含 `.step-plugin/marketplace.json`），不是 `plugins` 或单个插件目录。本地市场名为 `wallpaper-pilot-local`。
2. 已安装 **Wallpaper Engine Pilot** 时不要重复添加同名市场。先恢复背景，核对原来源；要改用本仓库，关联本地来源目录到仓库根，更新市场并检查插件更新。不要先卸载，原地升级才能保留同一安装实例的参数。
3. 首次使用在「发现」安装，从详情或右栏打开工作台。点「扫描壁纸库」，选择图片或 MP4 并应用。核对宿主确认框里的标题和格式。调整外观后，恢复原背景，再次应用同一素材，核对亮度和缩放是否恢复。

`release/dfsc-wallpaper-pilot-0.3.7.zip` 是单插件便携交付包，解压后不含市场清单。它不表示 DFSC 支持直接导入 ZIP，也不是社区投稿入口。

## 目录与发布方式

| 路径 | 用途 |
| --- | --- |
| `plugins/dfsc-wallpaper-pilot/` | 随源码交付的可安装资源，社区登记的 `source.path` |
| `.step-plugin/marketplace.json` | 本仓库的本地市场清单 |
| `src/` | 托管 WebUI、Steam 扫描、压缩缓存和前端桥 |
| `vendor/legacy-frontend/`、`vendor/licenses/` | 原始前端、美术和第三方许可 |
| `vendor/pilot-icon.svg`、`vendor/pilot-icon.png` | 「落日山海」图标源稿（内嵌山景，窗口和齿轮可编辑）与构建输入，仅 512×512 PNG 随插件打包为 `icon.png` |
| `scripts/`、`test/` | 构建、打包、校验和隔离验收 |
| `docs/` | 投稿说明、验证记录和中英文插件文档源文件 |
| `release/`、`.verify/`、`marketplace/` | 本地产物或旧输出，不进入 Git 或插件包 |

插件背景本身是临时的，服务停止或 DFSC 退出后撤销。宿主按安装实例和素材内容单独保存外观编辑；插件的压缩缓存仅限同一托管 profile，不能保证跨重装复用。详见[随包说明](docs/plugin-readme.md)。

## 开发与校验

使用 Node.js 20+。构建和单元测试不需要安装依赖，不打入 `node_modules`、日常配置、壁纸、缓存或验收数据。

```sh
npm run build           # 由 src、vendor 和文档重新生成 plugins/dfsc-wallpaper-pilot
npm run check
npm test
npm run verify:package  # 在临时目录重建并逐文件比较，不覆盖已有发行目录
```

`npm run build -- --out <目录>` 可生成原有的独立市场布局 `<目录>/dfsc-wallpaper-pilot`，用于已有本地来源。请只指向本插件管理的构建目录。

生成 ZIP 需要 Python 3 标准库。已有同名归档时不会覆盖。

```sh
npm run package         # 先通过 verify:package，再创建并重新读取 release/ 下的 ZIP
```

## 验收与投稿

`verify`、`verify:cancel`、`verify:ui` 和 `verify:compression` 需要真实的本地 Wallpaper Engine 库。后两者分别还需要 Playwright 和 FFmpeg。UI 验收可用 `PLAYWRIGHT_MODULE` 指定已安装模块；真实压缩会运行数分钟。插件包使用 `WALLPAPER_PILOT_ROOT` 覆盖时，`verify` 的版本检查仍以本仓库 `package.json` 为准。

`verify:dfsc` 只在 Windows 上使用匹配版本的 DFSC 后台验收启动器、临时配置和临时本地市场，不接管日常窗口。它先执行 `verify:package`，将安装回执和实际安装文件绑定到已核验的仓库候选包指纹。若设置了 `WALLPAPER_PILOT_ROOT`，该变量只能指向同一候选目录，不能替换为另一份插件。

先关闭冲突工作台，确保 `47662` 空闲。需要 `DFSC_VERIFY_EXE`（打包的宿主程序）、`DFSC_DESKTOP_ROOT`（含 Playwright、Electron、`@electron/asar` 和 `semver` 的 Desktop 目录），可选 `DFSC_VERIFY_SCRIPTS`（官方 `scripts/` 目录，默认取前者下的同名目录）。若工具单独导出，按官方依赖结构放置模块或设置 `NODE_PATH`。

`npm run verify:dfsc -- --previous <旧版插件目录>` 验证原地升级和参数保留；加 `--compress` 会用真实 FFmpeg 处理大 MP4，并在同一临时实例中再次应用以验证缓存。完整命令、已测范围见[验证记录](docs/VERIFICATION.md)。登记、固定提交和投稿步骤见[社区投稿说明](docs/SUBMISSION.md)。本地检查不代表社区审核或远端 CI 已通过。
