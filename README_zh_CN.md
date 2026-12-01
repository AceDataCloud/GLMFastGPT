# Ace Data Cloud GLM-5 Turbo FastGPT 插件

![GLM-5 Turbo](logo.png)

在 FastGPT 工作流中用独立的 Ace 应用密钥运行一次 `glm-5-turbo` 文本推理。首版接受一个文本输入，输出上限为 1024 tokens。 [接口契约](https://docs.acedata.cloud/openapi/glm.json)

安装后配置可访问 `/glm/chat/completions` 的 [应用密钥](https://platform.acedata.cloud/console/applications)。在节点中填写提示语或引用前一个节点的文本，再确认计费。输出可供下游使用，另有 API 报告的模型、结束原因和 token 用量。当结束原因为 `length` 时，输出达到模型的本次响应上限。

[隐私说明](PRIVACY.md) · [Apache 2.0 许可证](LICENSE)
