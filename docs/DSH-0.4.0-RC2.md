# DeepSeek Harness 0.4.0-rc.2 验证

插件版本 0.1.13。验证日期 2026-12-29。

目标为 [官方 RC2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2)。
使用 Node.js 24.22.3 和 Cordis 4.3.0。
RC2 调整宿主新建文本文件权限。
插件通过自身文件接口读写，继续保留原有文件权限策略。

## 验证

运行项目检查并在独立 Web profile 安装启动。
发布前核对 PR CI，公开后校验包并再次安装。

## 恢复

先备份 profile 配置和插件数据。
确认无活跃操作后安装与宿主匹配的上一版包。
