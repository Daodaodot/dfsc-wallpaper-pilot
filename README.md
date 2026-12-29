# Wallpaper Engine Pilot

Wallpaper Engine Pilot 是一个 DFSC 插件，保留旧版 Wallpaper Engine Pilot 的壁纸库和 Stellar 预览界面，通过正式权限 `appearance.background.apply` 应用背景。

当前版本：**0.3.6**

## 功能

- 扫描本机 Steam Wallpaper Engine 库，支持创意工坊和本地项目。
- 应用 PNG/JPEG 封面和不超过 256 MiB 的 MP4。
- 对 256 MiB 到 1 GiB 的 MP4 提供显式应用流程，优先复用压缩缓存。
- FFmpeg 保持 4K60、CRF 22、音频原样复制，显示真实进度、阶段和完成体积。
- 压缩结果按源文件路径、大小、修改时间和参数版本持久缓存，最多 8 个文件、2 GiB。
- 仅请求 `appearance.background.apply`，不修改宿主、Steam 文件或 Windows 桌面壁纸。
- 扫描列表只显示可应用的图片、MP4、静态封面和固定 Stellar 预览；其余不兼容条目会被过滤。

## 仓库结构

```text
src/                  插件后端、Steam 扫描、压缩、缓存和前端兼容桥
scripts/              构建、fingerprint、smoke 和验收脚本
test/                 缓存、Steam 扫描和属性单元测试
vendor/legacy-frontend 旧版 pilot 前端原始资源
vendor/licenses        Lucide 和 Three.js 许可
docs/                  插件说明和架构备注
marketplace/           构建生成的本地市场，已加入 .gitignore
```

## 构建

需要 Node.js 20 或更高版本。构建和单元测试不需要安装第三方包。

```powershell
npm run build
npm test
npm run check
```

默认输出到：

```text
marketplace/dfsc-wallpaper-pilot
```

也可以指定其他输出目录：

```powershell
npm run build -- --out "D:\path\to\marketplace"
```

## 安装到 DFSC

1. 在 DFSC 插件中心添加本地市场目录，选择 `marketplace`。
2. 安装 **Wallpaper Engine Pilot**。
3. 打开插件工作台，扫描壁纸库，选择壁纸并应用。
4. 应用超过 256 MiB 的 MP4 时，插件会优先复用压缩缓存，未命中时才压缩到宿主限制内。

插件背景本身仍是临时能力：关闭插件背景、替换插件或退出 DFSC 后会被撤销。外观参数的保存取决于宿主版本：

- DFSC `2.0.0-preview.3` 及以上会按插件安装实例和素材内容记住亮度、缩放、位置等调整，再次应用同一素材时自动恢复。
- 较早宿主只会在当前活跃背景的内存中保留调整，关闭后不会恢复。
- 重新编码或替换素材会生成新的内容键；清除插件权限中的背景偏好会忘记该安装实例的调整。

## 宿主兼容性

- `appearance.background.apply` 来自上游 PR #322。
- MP4 正文透明修复来自 PR #329。
- 插件壁纸外观偏好持久化来自 PR #333。
- 当前 daily `2.0.0-preview.3` 已包含以上修复。

## 验收

```powershell
npm run verify
npm run verify:cancel
npm run verify:ui
npm run verify:compression
```

说明：

- `verify` 需要本机存在可扫描的 Steam Wallpaper Engine 库。
- `verify:ui` 需要 Playwright，可运行 `npm install` 后执行。
- 本机已有其他 Playwright 安装时，可以设置 `PLAYWRIGHT_MODULE` 指向其模块路径。
- `verify:compression` 需要真实 MP4、FFmpeg 和 ffprobe，完整压缩可能需要数分钟。
- 验收产物写入 `.verify/`，不会进入 Git。

## 许可

项目代码采用 MIT，见 `LICENSE`。旧版前端和第三方资源许可见 `vendor/licenses/` 与 `NOTICE.md`。
