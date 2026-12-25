import { getModels } from "@earendil-works/pi-ai/compat";
import { describe, expect, it } from "vitest";
import { registerSingleProviderPlugin } from "../../test/helpers/plugins/plugin-registration.js";
import { registerProviderPlugin } from "../../test/helpers/plugins/provider-registration.js";
import { expectPassthroughReplayPolicy } from "../../test/helpers/provider-replay-policy.ts";
import plugin from "./index.js";

describe("opencode-go provider plugin", () => {
  it("registers image media understanding through the OpenCode Go plugin", async () => {
    const { mediaProviders } = await registerProviderPlugin({
      plugin,
      id: "opencode-go",
      name: "OpenCode Go Provider",
    });

    expect(mediaProviders).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "opencode-go",
          capabilities: ["image"],
          defaultModels: { image: "kimi-k2.6" },
          describeImage: expect.any(Function),
          describeImages: expect.any(Function),
        }),
      ]),
    );
  });

  it("owns passthrough-gemini replay policy for Gemini-backed models", async () => {
    await expectPassthroughReplayPolicy({
      plugin,
      providerId: "opencode-go",
      modelId: "gemini-2.5-pro",
      sanitizeThoughtSignatures: true,
    });
  });

  it("keeps non-Gemini replay policy minimal on passthrough routes", async () => {
    await expectPassthroughReplayPolicy({
      plugin,
      providerId: "opencode-go",
      modelId: "qwen3-coder",
    });
  });

  it("leaves OpenCode Go models to Pi's built-in registry", async () => {
    const provider = await registerSingleProviderPlugin(plugin);
    expect(provider.catalog).toBeUndefined();

    const models = new Map(getModels("opencode-go").map((model) => [model.id, model]));
    expect([...models.keys()]).toEqual([
      "claude-haiku-5-5",
      "minimax-m3",
      "qwen3.7-plus",
      "qwen3.8-flash",
      "qwen3.8-max",
      "qwen4-max",
      "gemini-4-argon",
      "beam-contributor",
      "deepseek-v4-pro",
      "deepseek-v4.1-flash",
      "glm-5.3",
      "glm-5.3-flash",
      "glm-5.4",
      "hy3",
      "hy4",
      "hy4-flash",
      "hy4-preview",
      "iceman-contributor-free",
      "kimi-k3",
      "kimi-k3.1-pro",
      "longcat-2.5",
      "mimo-v2.6-flash",
      "mimo-v2.6-pro",
      "minimax-m3.1-flash",
      "step-5",
      "gpt-5.6-luna",
      "gpt-6-luna",
      "grok-4.7",
      "muse-spark-1.2-contributor",
      "muse-spark-1.3-contributor",
    ]);

    expect(models.get("claude-haiku-5-5")).toMatchObject({
      api: "anthropic-messages",
      baseUrl: "https://opencode.ai/inference/go/anthropic",
      input: ["text", "image"],
      reasoning: true,
      contextWindow: 1_000_000,
      maxTokens: 128_000,
    });
    expect(models.get("glm-5.4")).toMatchObject({
      api: "openai-completions",
      baseUrl: "https://opencode.ai/inference/go/openai/v1",
      input: ["text", "image"],
      reasoning: true,
      contextWindow: 1_000_000,
      maxTokens: 131_072,
    });
    expect(models.get("gpt-6-luna")).toMatchObject({
      api: "openai-responses",
      baseUrl: "https://opencode.ai/inference/go/openai/v1",
      input: ["text", "image"],
      reasoning: true,
      contextWindow: 1_050_000,
      maxTokens: 128_000,
    });
    expect(models.get("gemini-4-argon")).toMatchObject({
      api: "google-generative-ai",
      baseUrl: "https://opencode.ai/inference/go/google/v1beta",
      input: ["text", "image"],
      reasoning: true,
      contextWindow: 1_048_576,
      maxTokens: 65_536,
    });
  });

  it("canonicalizes stale OpenCode Go base URLs", async () => {
    const provider = await registerSingleProviderPlugin(plugin);

    expect(
      provider.normalizeConfig?.({
        provider: "opencode-go",
        providerConfig: {
          api: "openai-completions",
          baseUrl: "https://opencode.ai/go/v1/",
          models: [],
        },
      } as never),
    ).toMatchObject({
      baseUrl: "https://opencode.ai/zen/go/v1",
    });

    expect(
      provider.normalizeResolvedModel?.({
        provider: "opencode-go",
        model: {
          provider: "opencode-go",
          id: "kimi-k2.5",
          name: "Kimi K2.5",
          api: "openai-completions",
          baseUrl: "https://opencode.ai/go/v1",
          reasoning: true,
          input: ["text"],
          cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
          contextWindow: 262_144,
          maxTokens: 65_536,
        },
      } as never),
    ).toMatchObject({
      baseUrl: "https://opencode.ai/zen/go/v1",
    });

    expect(
      provider.normalizeTransport?.({
        provider: "opencode-go",
        api: "openai-completions",
        baseUrl: "https://opencode.ai/go/v1",
      } as never),
    ).toEqual({
      api: "openai-completions",
      baseUrl: "https://opencode.ai/zen/go/v1",
    });

    expect(
      provider.normalizeTransport?.({
        provider: "opencode-go",
        api: "anthropic-messages",
        baseUrl: "https://opencode.ai/go",
      } as never),
    ).toEqual({
      api: "anthropic-messages",
      baseUrl: "https://opencode.ai/zen/go",
    });
  });
});
