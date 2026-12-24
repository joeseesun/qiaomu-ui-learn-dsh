# DeepSeek Harness 0.3.0-rc.5 验证

插件版本 0.1.11。验证日期 2026-12-23 至 24 日。

## 兼容范围

[官方 RC5 发布说明](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.5)调整 PowerShell 工具描述参数和后台状态。宿主要求 Node.js 24.22.3 或符合官方要求的更新版本。本次使用 24.22.3 和 Cordis 4.2.1。保留已有宿主声明，增加 RC5。旧版本未在本轮重新运行。

## 验证

项目检查、独立 Web profile 安装启动及核心操作见 [操作记录](DSH-0.3.0-RC5-OPERATIONS.md)。

## 恢复

先备份 profile 数据。在无活跃操作时安装上一版本包，并使用匹配的宿主。旧包见项目 Releases。
