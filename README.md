# Ace Data Cloud GLM-5 Turbo for FastGPT

![GLM-5 Turbo](logo.png)

Use a dedicated Ace Data Cloud application key for a single text completion inside a FastGPT workflow. The tool calls `glm-5-turbo` on the [dedicated API contract](https://docs.acedata.cloud/openapi/glm.json), with one text input and up to 1024 output tokens.

## Quick start

1. Install the plugin. Configure an [Ace Data Cloud application key](https://platform.acedata.cloud/console/applications) that can call `/glm/chat/completions`.
2. Add **Ace Data Cloud GLM-5 Turbo** to a workflow. Enter one prompt or connect text from an earlier node, then enable **Confirm billable request**.
3. Run the node once and use **Answer text** downstream. The requested and reported models, finish reason, and reported token counts are separate outputs. A `length` finish reason indicates that the model reached its response limit.

The first release is stateless and accepts up to 8000 characters. Use Node.js 22+ and pnpm 10. Run `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm run type-check`, `pnpm run build`, `pnpm run check`, and `pnpm run pack`. The tests use fixtures.

[Privacy](PRIVACY.md) · [Apache 2.0 license](LICENSE)
