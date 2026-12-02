// 该文件由 scripts/sync-models.ts 从 registry/models.json 自动生成。
// 作用：扩展运行时 fetch 公开清单失败时的离线 fallback。
// 不要手动编辑--改模型请跑 `npm run sync`，或编辑 registry/models.json 后再跑 sync。
import type { ProviderModelConfig } from "@earendil-works/pi-coding-agent";

export const FALLBACK_MODELS: ProviderModelConfig[] = [
  {
    "id": "doubao-seed-evolving",
    "name": "doubao-seed-evolving",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 256000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "doubao-seed-2-1-pro",
    "name": "doubao-seed-2-1-pro",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 256000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "doubao-seed-2-1-lite",
    "name": "doubao-seed-2-1-lite",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 256000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "doubao-seed-2-0-mini",
    "name": "doubao-seed-2-0-mini",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 256000,
    "maxTokens": 128000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "glm-5-4-261123",
    "name": "glm-5-4-261123",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "kimi-k3.1-pro",
    "name": "kimi-k3.1-pro",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 128000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "deepseek-v4-1-flash",
    "name": "deepseek-v4-1-flash",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 384000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "deepseek-v4-1-flash-economy",
    "name": "deepseek-v4-1-flash-economy",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 384000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "kimi-k2-8-preview",
    "name": "kimi-k2-8-preview",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 256000,
    "maxTokens": 32000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "glm-5-3-flash",
    "name": "glm-5.3-flash",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 128000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "glm-5.3",
    "name": "glm-5.3",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "deepseek-v4-pro",
    "name": "deepseek-v4-pro",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 384000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "deepseek-v4-flash",
    "name": "deepseek-v4-flash",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1024000,
    "maxTokens": 384000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "kimi-k3",
    "name": "kimi-k3",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 32000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  },
  {
    "id": "kimi-k2.7-code",
    "name": "kimi-k2.7-code",
    "reasoning": true,
    "input": [
      "text",
      "image"
    ],
    "cost": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite": 0
    },
    "contextWindow": 256000,
    "maxTokens": 32000,
    "compat": {
      "supportsDeveloperRole": false,
      "maxTokensField": "max_tokens"
    }
  }
];
