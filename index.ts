import { createToolHandler, defineTool, type InputSchemaMetaType, type OutputSchemaMetaType, type SecretSchemaMetaType } from '@fastgpt-plugin/sdk-factory';
import z from 'zod';
import { complete, finishReasons } from './src/client.ts';

const handler = createToolHandler({
  secretSchema: z.object({
    apiKey: z.string().min(1).meta({ title: 'Ace Data Cloud API key', description: 'Application key without Bearer.', isSecret: true } satisfies SecretSchemaMetaType)
  }),
  inputSchema: z.object({
    prompt: z.string().trim().min(1).max(8000).meta({ title: 'Workflow text', description: 'One prompt or text from a preceding workflow node.', isToolParam: true } satisfies InputSchemaMetaType),
    confirmed: z.boolean().default(false).meta({ title: 'Confirm billable request', description: 'Enable after confirming the completion can use credits.' } satisfies InputSchemaMetaType)
  }),
  outputSchema: z.object({
    answer: z.string().meta({ title: 'Answer text' } satisfies OutputSchemaMetaType),
    requestedModel: z.string().meta({ title: 'Requested model' } satisfies OutputSchemaMetaType),
    reportedModel: z.string().meta({ title: 'Model reported by the API' } satisfies OutputSchemaMetaType),
    finishReason: z.enum(finishReasons).meta({ title: 'Finish reason' } satisfies OutputSchemaMetaType),
    promptTokens: z.number().nullable().meta({ title: 'Reported prompt tokens' } satisfies OutputSchemaMetaType),
    completionTokens: z.number().nullable().meta({ title: 'Reported completion tokens' } satisfies OutputSchemaMetaType),
    traceId: z.string().meta({ title: 'Trace ID' } satisfies OutputSchemaMetaType)
  }),
  handler: async (input, ctx) => complete(input, ctx.secrets?.apiKey ?? '')
});

export default defineTool({
  manifest: {
    pluginId: 'acedataGlm',
    version: '0.1.0',
    name: { en: 'Ace Data Cloud GLM-5 Turbo', 'zh-CN': 'Ace Data Cloud GLM-5 Turbo' },
    description: { en: 'Run one confirmed GLM-5 Turbo text completion with an application key and pass the result to your workflow.', 'zh-CN': '用应用密钥在工作流内确认一次 GLM-5 Turbo 文本推理，并传递结果。' },
    versionDescription: { en: 'Initial FastGPT release', 'zh-CN': '首个 FastGPT 版本' },
    author: 'Ace Data Cloud',
    repoUrl: 'https://github.com/AceDataCloud/GLMFastGPT',
    tutorialUrl: 'https://github.com/AceDataCloud/GLMFastGPT#quick-start',
    tags: ['productivity'],
    permission: []
  },
  handler
});
