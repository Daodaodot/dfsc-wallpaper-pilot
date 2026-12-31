# Wallpaper Engine Pilot 0.3.7 本地验收记录

2026-12-31，Windows x64。验收对象为本地工作区的 0.3.7 候选包，不是社区同步副本，也不是 GitHub Release。尚未提交、推送或登记 0.3.7 的上游提交。

## 候选包

| 项目 | 结果 |
| --- | --- |
| 插件 | `dfsc-wallpaper-pilot`，版本 `0.3.7` |
| 本地市场 | `.step-plugin/marketplace.json`，名称 `wallpaper-pilot-local` |
| 可安装资源 | `plugins/dfsc-wallpaper-pilot/`，41 个文件，3,321,167 字节 |
| 包指纹（SHA-256） | `4a12628fb8752aff4904ff94bfc05ecf4c14bc3f3268813e63350d41c810955d` |
| 便携 ZIP | `release/dfsc-wallpaper-pilot-0.3.7.zip`，1,778,626 字节 |
| ZIP SHA-256 | `8802c4035ac7b3df2d4e85625fdd93d3d2dc8646ce80458c9e402f428520e527` |
| 市场图标 | 「落日山海」圆角版，`icon.png`，512×512 RGBA，129,918 字节（126.87 KiB） |
| 图标源稿 | `vendor/pilot-icon.svg` 内嵌绘制的山景，双窗口与齿轮为可编辑矢量路径；构建只复制 PNG，不复制 SVG |

ZIP 内只有一个插件根目录，不含 `.step-plugin`、`.git`、`.verify`、开发依赖、用户配置、媒体库或运行日志。它是文件交付包，不是 DFSC 的直接导入入口。要作为本地市场使用，请选择含 `.step-plugin/marketplace.json` 的仓库根目录。

与本机保留的 0.3.6 构建副本逐项比较：原有 34 个文件无删除；统一 LF 后 31 个内容相同，仅 `step.plugin.json`、`dfsc.plugin.json` 和 `README.md` 有内容变化。新增图标、更新记录、英文说明、许可与素材声明等 7 个文件。`frontend/` 和 `dist/` 没有行为改动。

加入图标前的 0.3.7 本地 ZIP 与当前包相比，仅新增 `icon.png`，修改 `step.plugin.json`、`CHANGELOG.md` 和 `NOTICE.md`。与确认前的图标候选包相比，仅 `icon.png`、`CHANGELOG.md` 和 `NOTICE.md` 变化。图标将 Wallpaper Engine 双窗口和齿轮融入原创山湖落日，不使用用户壁纸。来源及非官方声明见 [NOTICE.md](../NOTICE.md)。

确认稿为 149,188 字节。为满足 DFSC 的 128 KiB 上限，仅在低对比度区域轻微降噪；透明通道与确认稿逐像素相同，RGB 各通道最大差值为 1/255。已对照检查成图，未改变圆角、构图或配色。

## 环境和边界

- 宿主：已打包的 DFSC `2.0.0-preview.7`，桌面源码基线 `55508c819f532d6beb5864b867132d7d8f7f08ec`。使用该版本官方后台验收启动器、Playwright 1.60.0、Electron 44.4.5、`@electron/asar` 3.2.18 和 `semver` 7.8.5。未重建或修改宿主。
- 工具：Node.js 24.15.0、npm 11.12.1、Python 3.10.6、FFmpeg / ffprobe 8.0。开发工具不进入插件包。
- 隔离：临时工作区、用户数据目录、AppData、个人背景图片、离线模型配置和本地市场。隐藏启动，不抢焦点。使用真实 DFSC 安装、升级和卸载流程；原生文件选择、窗口可见性与权限确认由测试驱动。实际系统对话框不是人工点击验收。
- 数据：只读本机 Steam 库和媒体。测试前后比对临时配置中的个人背景图片、选项和 `state.json` 原始字节，不用日常配置作基线。未登录账号或发送模型请求。截图、临时市场、票据及日志不作为投稿材料。

## 可复跑的检查

| 检查 | 结果 |
| --- | --- |
| `npm run build`、`npm run check` | 生成正式目录；运行时、构建和验收脚本语法通过 |
| `npm test` | 15 项通过，0 失败、0 跳过。含扫描边界、缓存、属性补丁、重复构建、随包文档链接、图标路径/字节/PNG 头及保护其他市场条目 |
| `npm run verify:package` | 白名单、文件类型、大小、目录隔离、干净重建逐字节比对、包指纹及本地市场清单通过 |
| `npm run package` | 创建 ZIP，重新打开核对路径、CRC、41 个文件的原始字节；另一次独立临时构建生成的 ZIP 逐字节相同。同名文件不会被覆盖 |
| `node scripts/verify.mjs` | 托管服务、票据、未授权拒绝、18 项可见目录、封面、临时素材申请和释放、星辰巡航参数校验通过 |
| `node scripts/verify-cancel.mjs` | 取消后任务返回 404，临时素材目录剩余 0 个文件 |
| `node scripts/verify-ui.mjs` | 独立 Playwright 页面检查通过。实际扫描，模拟权限和压缩状态；核对进度控件、失败反馈、应用与恢复调用、星辰巡航预览和返回。检查 1100×760 与 720×900 截图，窄屏无横向溢出，减少动态时过渡为 0 秒。此处的 55% 是界面测试值 |

`verify`、`verify:ui`、`verify:cancel` 的 npm 快捷命令会先重建。要验收已封装的候选目录，先执行 `npm run verify:package`，再直接调用表中的 Node 脚本。截图输出到 `.verify/ui-*`，可能包含本机素材标题和封面，不要原样公开。

## 真实宿主验收

| 场景 | 实测结果 |
| --- | --- |
| 图标显示 | 安装前、安装后和升级后，宿主返回的 PNG 与候选文件逐字节相同。已查看「发现」72×72、详情 80×80 的实际截图；升级后的「已安装」紧凑卡片通过 48×48 原生解码、布局和来源检查，卡片截图未捕获 |
| 全新安装 | 从空临时配置添加本地市场，在「发现」搜索并经安装对话框安装 0.3.7。宿主读到了作者、维护者、依赖、唯一权限、更新记录和英文说明。安装回执、实际目录与候选包指纹一致 |
| 0.3.6 → 0.3.7 | 在临时配置预置旧版本地市场，安装 0.3.6 后关联 0.3.7 来源，刷新、预检、关闭运行中的工作台并更新。安装实例 ID 不变，新目录和回执均匹配 0.3.7 |
| 确认与静态背景 | 先拒绝一次：工作台显示错误，未应用背景。允许后宿主解码图片，工作台恢复操作再次请求确认。修改亮度 62、缩放 113、水平位置 44，恢复再应用仍保留；升级后同一素材也保留这三项 |
| 普通 MP4 | 1280×768、约 9.43 秒。主窗口及 MiniChat 均解码并推进播放时间；新会话与消息正文透明。MiniChat 隐藏时暂停，主窗口减少动态时移除视频。亮度 68、缩放 125 在恢复再应用后保留 |
| 真实大 MP4（加入图标前） | 4K 源文件 533,266,787 字节（508.56 MiB），实际压缩至 247,364,451 字节（235.91 MiB），播放尺寸仍为 3840×2160。该轮进度控件记录 87 个非零采样，含中间编码进度和 100%；已查看宿主截图中的阶段、22% 和进度条。同一实例再次应用命中缓存、体积一致，亮度 59 保留 |
| 退出与清理 | 恢复原背景、停止工作台、卸载插件、移除临时市场。确认播放快照清理，测试配置里的个人图片、外观选项及文件字节未变。无模型请求或页面脚本异常，结束后删除临时配置 |

含图标的候选包复跑：全新安装通过 6 组，0.3.6 原地升级通过 7 组。每次应用等工作台空闲后，均核对 `status.activeId` 与所选 `item.id`，分别通过 4 次和 5 次；恢复后确认活动 ID 清空。两次宿主验收均使用 `verify:package` 输出的候选指纹，不以同 ID、同版本的目录自证。

另用反例检查验收脚本：普通应用和压缩应用返回同类型的错误素材 ID 时均被拒绝，返回所选 ID 时通过。用相同清单、不同 CSS 的临时副本覆盖候选路径时，脚本在探测端口和启动宿主前拒绝执行。

上表大 MP4 数据来自加入图标前、运行代码完全相同的候选包。真实压缩由宿主中的插件运行 FFmpeg；图标更新后未重复编码，也未另跑独立的 `verify:compression`。缓存结论仅限同一临时安装实例。升级场景不是删除重装，也不代表已验证从 GitHub 拉取社区更新。日常安装的 0.3.6 未参与更新。

补充检查：Desktop 内置浏览器用合成素材打开同一套画廊静态资源，控制台 0 错误、0 警告，快照显示 55% 进度；加载完成后的截图两次超时，未计为视觉验收通过。上面的宽窄屏截图来自独立 Playwright，22% 截图来自真实宿主验收。

## 社区市场离线预检

基于 `7oMB2006/dfsc-community-plugins` 的 `58ed9217c803565de2d825ffcfde10bde5a8fc32`，在不含 Git 的临时目录复制原四个条目。对 ZIP 中的候选文件计算锁记录，再按市场规则用 `docs/plugin-readme.md` 覆盖临时副本的 `README.md`，生成原生清单。仅在此临时结构中使用全零 SHA 作为未发布占位，未执行远端同步或 Git 写操作。

- `inventory`、`plugin_manifest` 和 `python -B scripts/validate-marketplace.py --root <临时目录> --check` 通过，含原四个条目和本插件共五个条目。
- `node scripts/check-plugin-metadata.mjs`：0 错误、1 提醒。提醒来自既有 `dfsc-github` 未声明 `requirements.dfsc`，本插件没有提醒。
- `node --test tests/plugin-metadata.test.mjs`：市场声明检查器的 15 项测试通过，与插件自身的测试分开计数。

未执行正式固定提交同步、完整市场 Python 测试套件或远端 Windows / Ubuntu CI。全零占位、本地预检、文件哈希均不能代替正式来源提交或审核批准。投稿前仍需按[投稿说明](SUBMISSION.md)核对实际提交和素材分发权。

## 如何复跑宿主验收

先关闭占用 `47662` 的工作台，准备可读的 Steam 库、可直接播放的 MP4、图片或静态封面、匹配的星辰巡航项目。压缩场景另需一个超过 256 MiB 的可压缩 MP4，并在 PATH 中提供含 libx264 的 FFmpeg 和 ffprobe。每次使用新的临时配置，勿将日常 profile 作为测试目录。

在独立 PowerShell 会话中，把下列路径替换成对应版本的本机路径。`DFSC_VERIFY_SCRIPTS` 应含该版本 `desktop-acceptance.mjs`、`test-profile.mjs`、`close-desktop-fixture.mjs` 及相邻的 `electron/acceptance-mode.mjs`。若这些脚本直接从依赖目录加载，可省略该变量；单独导出时用 `NODE_PATH` 指向宿主依赖。UI 脚本也可使用已安装的 Playwright。

```powershell
$env:DFSC_DESKTOP_ROOT = 'C:\path\to\Desktop'
$env:DFSC_VERIFY_EXE = 'C:\path\to\Desktop for Step Code.exe'
$env:DFSC_VERIFY_SCRIPTS = 'C:\path\to\matching-tools\scripts'
$env:NODE_PATH = Join-Path $env:DFSC_DESKTOP_ROOT 'node_modules'
$env:PLAYWRIGHT_MODULE = Join-Path $env:NODE_PATH 'playwright'
node scripts/verify-ui.mjs
node scripts/verify-dfsc.mjs

# 可选：另备旧版插件目录。旧的 marketplace/ 不随 Git 分发。
$previous = 'C:\path\to\previous\dfsc-wallpaper-pilot'
node scripts/verify-dfsc.mjs --previous $previous --compress
```

结果写入 `.verify/dfsc-*/results.json`。不带 `--compress` 可缩短检查；不要把旧版压缩耗时或缓存命中当成本次结果。测试未覆盖所有预览版、第三方主题、解码器、多显示器组合或长期负载；不涉及模型、计费和真实用户账号。
