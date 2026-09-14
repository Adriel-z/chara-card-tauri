<div align="center" id="top"> 
  <img src="./public/favicon.ico" alt="Chara Card" />

&#xa0;

<a href="https://adriel-z.github.io/chara-card-tauri/">网页版 demo</a>

</div>

<h1 align="center">角色设定卡生成器 · Chara Card</h1>

<p align="center">二次元角色的「角色设定卡」与「异世界来客证」生成器 —— 一切卡片均为虚构设定，仅用于同人创作、跑团与角色扮演。</p>

<p align="center">
  <a href="https://github.com/Adriel-z/chara-card-tauri/releases">
    <img alt="Github release" src="https://img.shields.io/github/release/Adriel-z/chara-card-tauri">
  </a>

  <a href="#">
    <img alt="Github top language" src="https://img.shields.io/github/languages/top/Adriel-z/chara-card-tauri">
  </a>

  <a href="#">
    <img alt="Github language count" src="https://img.shields.io/github/languages/count/Adriel-z/chara-card-tauri">
  </a>

  <a href="#">
    <img alt="Repository size" src="https://img.shields.io/github/repo-size/Adriel-z/chara-card-tauri">
  </a>

  <a href="https://github.com/Adriel-z/chara-card-tauri/blob/master/LICENSE">
    <img alt="License" src="https://img.shields.io/github/license/Adriel-z/chara-card-tauri">
  </a>

  <a href="https://github.com/Adriel-z/chara-card-tauri/issues">
    <img alt="Github issues" src="https://img.shields.io/github/issues/Adriel-z/chara-card-tauri" />
  </a>

  <a href="https://github.com/Adriel-z/chara-card-tauri/forks">
    <img alt="Github forks" src="https://img.shields.io/github/forks/Adriel-z/chara-card-tauri" />
  </a>

  <a href="https://github.com/Adriel-z/chara-card-tauri/stargazers">
    <img alt="Github stars" src="https://img.shields.io/github/stars/Adriel-z/chara-card-tauri" />
  </a>
</p>

<!-- Status -->

<!-- <h4 align="center">
	🚧  Chara Card 🚀 Under construction...  🚧
</h4>

<hr> -->

<p align="center">
  <a href="#dart-about">About</a> &#xa0; | &#xa0; 
  <a href="#sparkles-features">Features</a> &#xa0; | &#xa0;
  <a href="#rocket-technologies">Technologies</a> &#xa0; | &#xa0;
  <a href="#white_check_mark-requirements">Requirements</a> &#xa0; | &#xa0;
  <a href="#checkered_flag-starting">Starting</a> &#xa0; | &#xa0;
  <a href="#memo-license">License</a> &#xa0; | &#xa0;
  <a href="https://github.com/ddki" target="_blank">上游作者</a>
</p>

<br>

## :dart: About

二次元「角色设定卡」与「异世界来客证」生成器（Tauri 2 + Vue 3 桌面应用）。

项目基于 tauri 开发。 Windows 运行依赖于 MicrosoftEdgeWebView2Runtime，Windows10 2004 版本以后系统内置 WebView2Runtime，之前版本系统需要安装它， 官方下载地址：https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/#download-section

## ⚠️ 免责声明

_本工具生成的一切卡片均为虚构设定，仅用于同人创作、跑团与角色扮演。_

## :sparkles: Features

:heavy_check_mark: 生成角色设定卡与异世界来客证（正面 / 背面、彩色 / 黑白）;\
:heavy_check_mark: 自动抠图与抠取人脸（纯色背景一键去背）;\
:heavy_check_mark: 虚构世界观数据：大陆 / 都市 / 街区 / 势力 / 异世界;\
:heavy_check_mark: 桌面特性：托盘常驻、开机自启、后台常驻开关、自动更新;

## :rocket: Technologies

The following tools were used in this project:

- [tauri-vite-app-template](https://github.com/ddki/tauri-vite-app-template)

## :white_check_mark: Requirements

Before starting :checkered_flag:, you need to have [Git](https://git-scm.com), [Node](https://nodejs.org/en/), [Rust](https://www.rust-lang.org/) installed.

## :checkered_flag: Starting

```bash
# Clone this project
$ git clone https://github.com/Adriel-z/chara-card-tauri

# Access
$ cd chara-card-tauri

# Install dependencies
$ pnpm install

# Run the project
$ pnpm run tauri:dev

```

## :memo: License

This project is under license from GPL-3.0. For more details, see the [LICENSE](LICENSE) file.

Made with :heart: by <a href="https://github.com/ddki" target="_blank">ddki</a>

&#xa0;

<a href="#top">Back to top</a>

## 版本与发布

- 版本号形如 **1.0.0-Q1**（`Q1` 是发布批次，界面「设置 → 版本」只显示 `Q1`）。
  改动时三处同步：`src-tauri/tauri.conf.json`、`src-tauri/Cargo.toml`、`package.json`。
- 注意：**msi(WiX) 不接受非数字预发布标识**，因此 `bundle.targets` 固定为 `["nsis"]`（exe 安装包）。
- 打包：

```shell
pnpm install
pnpm tauri build        # 前端 type-check + vite build → Rust release → NSIS 安装包
```

- Q1 产物：

| 产物                                | 大小   | 说明                           |
| ----------------------------------- | ------ | ------------------------------ |
| `chara-card_1.0.0-Q1_x64-setup.exe` | 3.4 MB | NSIS 安装包                    |
| `chara-card-Q1-win64-tauri.exe`     | 7.7 MB | 免安装单文件（target/release） |

## 更新签名密钥（重要）

- 私钥**不在仓库里**，存放在 `%USERPROFILE%\.dsh\keys\chara-card\chara-card.key`，
  口令在 `%USERPROFILE%\.dsh\.credentials.yaml` 的 `TAURI_SIGNING_PRIVATE_KEY_PASSWORD_CHARA_CARD`。
- 打正式发版包（带 `.sig`）时设置这两个环境变量：

```shell
set TAURI_SIGNING_PRIVATE_KEY=<chara-card.key 的完整内容>
set TAURI_SIGNING_PRIVATE_KEY_PASSWORD=<上面的口令>
pnpm tauri build
```

- CI（`.github/workflows/release.yml`）读同名的 GitHub Secrets，改名发版时把这两个 secret 更新即可。
- 更新清单里的新公钥已写入 `tauri.conf.json` 的 `plugins.updater.pubkey`；
  **私钥/口令一旦丢失就无法再签发更新**，请与仓库分开备份。

## 来源与致谢

本项目由 `ddki/idcard-generator-tauri`（GPL-3.0）改造而来：全部设定改为虚构世界观，生成二次元**角色设定卡**与**异世界来客证**，
并替换全部文案、数据与卡面素材；另修复了启动崩溃、设置存储不可用、更新无法完成等问题，并轮换了更新签名密钥。

依据 GPL-3.0，本项目继续以 **GPL-3.0** 发布，原始版权与许可声明见 `LICENSE`。

- 上游项目：https://github.com/ddki/idcard-generator-tauri
- 配套的 Python 版：https://github.com/Adriel-z/chara-card

## 在线试用与下载

- **网页版 demo（免安装）**：https://adriel-z.github.io/chara-card-tauri/
  > 网页版可以正常生成并预览两张卡片；托盘、开机自启、后台常驻、自动更新只在桌面版提供。
- **下载桌面版**：https://github.com/Adriel-z/chara-card-tauri/releases
- **Gitee 镜像**：https://gitee.com/takiet/chara-card-tauri
