# Wallpaper Engine Pilot

Wallpaper Engine Pilot 是一个 DFSC 插件，保留旧版 Wallpaper Engine Pilot 的壁纸库和 Stellar 预览界面，通过正式权限 `appearance.background.apply` 应用背景。

当前版本：**0.3.3**

## 功能

- 扫描本机 Steam Wallpaper Engine 库，支持创意工坊和本地项目。
- 应用 PNG/JPEG 封面和不超过 256 MiB 的 MP4。
- 对 256 MiB 到 1 GiB 的 MP4 提供显式“压缩并应用”。
- FFmpeg 保持 4K60、CRF 22、音频原样复制，显示真实进度、阶段和完成体积。
- 压缩结果按源文件路径、大小、修改时间和参数版本持久缓存，最多 8 个文件、2 GiB。
- 仅请求 `appearance.background.apply`，不修改宿主、Steam 文件或 Windows 桌面壁纸。
- Scene、Web、Application 类型只展示，不执行。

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
4. 首次应用超过 256 MiB 的 MP4 时，插件会先压缩到宿主限制内。

插件背景是临时能力：关闭插件背景、替换插件或退出 DFSC 后会被撤销。亮度、缩放、位置等外观参数当前由宿主保存在活跃背景内存中，不会按壁纸持久化。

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
