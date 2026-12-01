import { afterEach, expect, test, vi } from 'vitest';
import { complete, requestedModel } from './client.js';

const input = { prompt: 'Summarize these meeting notes.', confirmed: true };
const terminal = { model: requestedModel, choices: [{ finish_reason: 'stop', message: { role: 'assistant', content: 'Meeting summary.', reasoning_content: 'Separate provider reasoning.' } }], usage: { prompt_tokens: 8, completion_tokens: 3 } };
afterEach(() => vi.unstubAllGlobals());

test('makes one bounded text call and returns terminal output and reported tokens', async () => {
  const mock = vi.fn().mockResolvedValue(Response.json(terminal, { headers: { 'x-trace-id': 'trace-fixture' } }));
  vi.stubGlobal('fetch', mock);
  await expect(complete(input, 'fixture-key')).resolves.toEqual({ answer: 'Meeting summary.', requestedModel, reportedModel: requestedModel, finishReason: 'stop', promptTokens: 8, completionTokens: 3, traceId: 'trace-fixture' });
  expect(mock).toHaveBeenCalledTimes(1);
  const [url, options] = mock.mock.calls[0]!;
  expect(url).toBe('https://api.acedata.cloud/glm/chat/completions');
  expect(options.redirect).toBe('error');
  expect(options.headers.Authorization).toBe('Bearer fixture-key');
  expect(JSON.parse(options.body)).toEqual({ model: requestedModel, messages: [{ role: 'user', content: input.prompt }], stream: false, max_tokens: 1024 });
});

test('requires confirmation, bounded input and a raw key before dispatch', async () => {
  const mock = vi.fn();
  vi.stubGlobal('fetch', mock);
  await expect(complete({ ...input, confirmed: false }, 'fixture-key')).rejects.toThrow('Confirm');
  await expect(complete({ ...input, prompt: '字'.repeat(8001) }, 'fixture-key')).rejects.toThrow('8000');
  await expect(complete(input, 'Bearer fixture-key')).rejects.toThrow('without the Bearer prefix');
  expect(mock).not.toHaveBeenCalled();
});

test('returns a length-limited result explicitly and rejects an empty completion', async () => {
  const partial = { ...terminal, usage: undefined, choices: [{ ...terminal.choices[0], finish_reason: 'length' }] };
  const mock = vi.fn().mockResolvedValueOnce(Response.json(partial)).mockResolvedValueOnce(Response.json({ ...terminal, choices: [] }));
  vi.stubGlobal('fetch', mock);
  await expect(complete(input, 'fixture-key')).resolves.toMatchObject({ finishReason: 'length', promptTokens: null, completionTokens: null });
  await expect(complete(input, 'fixture-key')).rejects.toThrow('final text completion');
  expect(mock).toHaveBeenCalledTimes(2);
});

test('reports model mismatches and access failures without retrying', async () => {
  const mock = vi.fn().mockResolvedValueOnce(Response.json({ ...terminal, model: 'unverified-model' }))
    .mockResolvedValueOnce(Response.json({ error: 'private diagnostics' }, { status: 403 }));
  vi.stubGlobal('fetch', mock);
  await expect(complete(input, 'fixture-key')).rejects.toThrow('unexpected model');
  await expect(complete(input, 'fixture-key')).rejects.toThrow('Ace Data Cloud HTTP 403');
  expect(mock).toHaveBeenCalledTimes(2);
});
