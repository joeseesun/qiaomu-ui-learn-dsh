# DeepSeek Harness 0.3.0-rc.4 验证

插件版本 0.1.10。验证日期 2026-12-17。

## 兼容范围

[官方 RC4 发布说明](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4)调整 Bash 工具的描述参数。宿主要求 Node.js 24.22.3 或满足官方要求的更新版本。本次使用 24.22.3 和 Cordis 4.2.1。保留已有宿主声明，增加 RC4。旧版本未在本轮重新运行。

## 验证

执行项目检查和安装包检查。使用官方 RC4 在独立 profile 安装并启动，核对安装文件。详细操作与验证边界见 [本次兼容记录](DSH-0.3.0-RC4-OPERATIONS.md)。

## 恢复

先备份 profile 数据。在无活跃操作时安装原版本包，并使用匹配的宿主。旧包见本项目 GitHub Releases。
