# 0.3.7 社区投稿说明（本地草稿）

这是首次新增条目的准备材料，尚未创建 PR。目标为 [dfsc-community-plugins](https://github.com/7oMB2006/dfsc-community-plugins)，不是向插件仓库提交 ZIP，也不是直接安装任意外部 GitHub 地址。

## 投稿前检查

1. 确认[素材归属与许可](../NOTICE.md)覆盖本次分发，尤其是组合图标中的 Wallpaper Engine 标记、星辰巡航预览、点云、回退图和品牌标识。代码 MIT 不授予美术再分发权。署名和原作品链接不能代替必要的授权。
2. 按[验证记录](VERIFICATION.md)复核候选包、指纹和 ZIP。`.verify/` 中可能含本机素材的截图或诊断信息，不作为投稿附件。
3. 经单独授权后，检查插件仓库差异，提交并推送 0.3.7 的发行资源。核对远端真实提交的 `step.plugin.json` 为 `0.3.7`，并逐文件比对 `plugins/dfsc-wallpaper-pilot/`。不要使用当前 0.3.6 提交、浮动分支、标签或 ZIP 哈希登记。
4. 另行确认社区仓库写入身份和目标仓库。以市场最新 `main` 为起点，在 `registry.json` 增加下方登记字段，将 `commit` 换成真实的完整 40 位 SHA；`license` 登记主代码许可 `MIT`，第三方及美术例外在 PR 披露。以 `docs/plugin-readme.md` 为 `docs/plugins/dfsc-wallpaper-pilot.md` 的内容，市场同步时会覆盖插件副本的 `README.md`。
5. 按市场 `CONTRIBUTING.md` 运行 `python3 scripts/sync-plugin.py --plugin dfsc-wallpaper-pilot`，审查生成的插件目录、锁文件及原生市场清单。不要直接修改生成副本或手填哈希。运行 `python3 scripts/validate-marketplace.py --check`、`python3 -m unittest discover -s tests -v`、`npm ci --ignore-scripts`、`node scripts/check-plugin-metadata.mjs` 和 `node --test tests/plugin-metadata.test.mjs`（Node.js 22+）。
6. 核对 PR 模板和 CI 提醒，补齐实测结果。Windows、Ubuntu 检查和至少一位非作者审核者的批准仍由市场流程决定。

## PR 正文

标题：`[新增] dfsc-wallpaper-pilot v0.3.7`

### 变更类型

- 变更类型：新增插件。更新、撤下及市场工具变更不适用。
- 用户可获得的功能或本次变更目的：在 DFSC 中浏览本机 Wallpaper Engine 库，预览封面和星辰巡航，申请将图片或 MP4 用作临时工作区背景，并可恢复原背景。不修改 Windows 桌面壁纸。

### 来源与交付

- 插件 ID：`dfsc-wallpaper-pilot`
- 资源版本：`0.3.7`（首次收录）
- 上游仓库：<https://github.com/Daodaodot/dfsc-wallpaper-pilot>
- 完整 40 位提交 SHA：待填，尚未提交或推送 0.3.7。
- 插件资源目录：`plugins/dfsc-wallpaper-pilot`；维护说明：`docs/plugins/dfsc-wallpaper-pilot.md`
- 市场图标：`step.plugin.json` 声明同包 `icon.png`。「落日山海」采用普通圆角正方形，基于 [Wallpaper Engine 官方标记](https://www.wallpaperengine.io/assets/brand/wallpaper-engine-logo.svg)中的双窗口和齿轮与本项目绘制的山湖落日组合，不使用用户壁纸。Wallpaper Engine 名称及商标归 Wallpaper Engine Team 所有，非官方图标。
- 许可证、依赖许可与素材归属：插件及适配代码 MIT，DFSC 示例派生代码 MIT，Three.js MIT，Lucide 及 Feather 衍生图标 ISC/MIT。详见上游 `NOTICE.md` 和 `licenses/`。星辰巡航原美术署名 7oMB2006，预览、点云、回退图及品牌标识不按代码许可重新授权。不含 Steam 用户壁纸、宿主程序或 FFmpeg 二进制。
- 所需 DFSC 宿主能力、外部组件与生效方式：托管 WebUI v1、本地票据 `local-ticket-v1`、`appearance.background.apply`。安装后在「发现」打开工作台，扫描库并选择素材。图片需要主题开放 `image-v1`，MP4 需要 `video-v1` 和可解码的 H.264 编码。应用和恢复由插件发起，宿主控制确认与生效。

### 市场展示声明

- `authors`：Wallpaper Engine Pilot contributors（原画廊与预览）、Desktop for Step Code contributors（扫描示例）。封装维护者为 Daodaodot，不代替原作者署名。
- `requirements.dfsc`：`>=2.0.0-preview.3 <2.0.0`，是接口声明，具体实测版本见下方。其他组合未逐一验证。
- `requirements.external`：必需 Windows Steam 和本地 Wallpaper Engine 项目，无需运行编辑器；大 MP4 压缩缓存未命中时需本机 `ffmpeg` 和 `ffprobe`，FFmpeg 含 `libx264`。随包声明附无凭据 HTTPS 说明，不自动下载依赖。
- 本次声明是否变化、上游文件路径及对应提交：首次收录，上游 `plugins/dfsc-wallpaper-pilot/dfsc.plugin.json`，提交 SHA 同上待填。

### 主题包组合

- `dfsc.theme.json`、渲染器、默认背景、插槽、主题组合、主题材质及资源释放：不适用。本插件通过宿主权限申请临时背景，不是可安装主题包，也不执行 Wallpaper Engine 动态项目。

### 风险与变更披露

- 文件、网络、外部进程和后台行为：以当前用户权限运行，非操作系统沙箱。只读扫描 Steam 安装信息、项目清单及媒体，不写 Steam 项目。工作台仅监听 `127.0.0.1:47662`；提供临时素材供宿主保存播放快照，另写实例内压缩缓存（最多 8 个文件、2 GiB）。大文件会查找本机工具，启动 `where.exe`、`reg.exe`、`ffmpeg`、`ffprobe`，消耗 CPU、内存和磁盘。停止服务、更新、移除或退出宿主后背景撤销；缓存和外观偏好不是同一个生命周期。
- 发送给第三方的数据与用途：插件不向第三方发送媒体、标题、路径或遥测。市场下载、宿主更新和星标查询由 DFSC 处理，不计入插件业务请求。
- 账户、Key、套餐额度或费用影响：不调用模型或付费 API，不需额外 Key 或套餐额度。用户自行准备 Steam、Wallpaper Engine 及可选 FFmpeg。
- 本次新增/变更的权限、依赖、数据用途及迁移要求：相比插件 0.3.6，完善发行结构、展示声明、市场图标、文档及许可，无运行逻辑、权限、依赖或数据用途变化，无个人背景迁移。社区市场为首次登记。
- 撤下原因与已安装用户的处理建议：不适用。手动停用时可先恢复背景，再关闭工作台并停用或卸载。

### 验证证据

- 静态校验与测试命令、结果：`npm run check`、`npm test`（15/15）、`npm run verify:package` 通过。ZIP 复读 41 个文件、CRC 与内容一致，独立重建字节相同。社区工具在临时目录对五个条目做离线预检，0 错误；唯一提醒为既有 `dfsc-github` 未声明宿主范围，与本插件无关。详见上游 `docs/VERIFICATION.md`。远端固定提交同步、完整市场测试及 CI 尚未验证。
- 实际安装/运行的宿主版本或提交、平台与结果：Windows x64，已打包 DFSC `2.0.0-preview.7`（桌面基线 `55508c819f532d6beb5864b867132d7d8f7f08ec`）。隔离配置下从本地市场发现并安装 0.3.7，核对安装回执与指纹；另测 0.3.6 原地升级后同一素材的外观参数保留、拒绝与允许确认、恢复、主窗口与 MiniChat 播放及卸载清理。文件选择、窗口可见性和原生确认由测试模拟，未操作日常配置。
- 图标与素材核对：全新安装 4 次、升级场景 5 次，工作台报告的活动素材 ID 均与所选项目一致。宿主安装回执和文件指纹与打包校验器核验的候选包一致。市场发现、详情、已安装列表均原生解码同一份 512×512 RGBA PNG，文件为 129,918 字节，低于 128 KiB 限制。
- 大文件实测：加入图标前，使用相同运行代码将 4K MP4 从 508.56 MiB 压至 235.91 MiB，记录 87 个非零进度采样，含中间值和 100%，宿主解码尺寸仍为 3840×2160。同一临时实例再次应用命中缓存，外观参数保留。
- 尚未验证的服务、模型、计费、兼容或长时间运行：其他宿主版本、第三方主题与解码器组合、长时间负载未全面验证。无模型、账户授权或计费调用。

### 投稿确认

- [ ] 已阅读 CONTRIBUTING.md 的风险与审核边界；不以收录或哈希锁声称安全认证。
- [ ] 已如实披露适用风险与未测项，没有提交真实凭据、配置、会话或运行日志。
- [ ] 更新已重新披露依赖、权限、数据用途和费用变化；无相关变化时已明确说明。
- [ ] 已核对市场展示声明及 CI 提醒；缺失或未验证项已说明，没有把漏声明写成“无依赖”或“全部兼容”。
