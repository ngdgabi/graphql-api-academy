window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-mcp-bridge",
    "tag": "MCP BRIDGE",
    "tier": "free",
    "title": {
      "hu": "GraphQL Trusted-Doc MCP Tool Bridge",
      "en": "GraphQL Trusted-Doc MCP Tool Bridge",
      "zh": "GraphQL 可信文档 MCP 工具桥接"
    },
    "summary": {
      "hu": "Típusozott TypeScript MCP handler előre regisztrált GraphQL műveletekkel és DataLoaderrel.",
      "en": "Typed TypeScript MCP handler executing curated GraphQL operations backed by DataLoader.",
      "zh": "基于预注册 GraphQL 操作与 DataLoader 的强类型 TypeScript MCP 桥接。"
    },
    "code": "import { graphql, parse, validate } from \"graphql\";\nimport { schema } from \"../schema\";\n\nconst WEATHER_DOC = `query WeatherReport {\n  weatherReport { status onlineCount warmest { name tempC } }\n}`;\n\nexport async function runMcpTool(name: string, ctx: any) {\n  if (name !== \"get_weather_report\") throw new Error(\"Denied tool\");\n  const doc = parse(WEATHER_DOC);\n  if (validate(schema, doc).length) throw new Error(\"Schema drift\");\n  return graphql({ schema, source: WEATHER_DOC, contextValue: ctx });\n}",
    "manifest": "federation_version: =2.9.0\nsubgraphs:\n  sensors:\n    routing_url: http://127.0.0.1:4001/graphql\n    schema: { file: ./schema.graphql }",
    "agentsMd": "# AGENTS.md — GraphQL & API Repo\n- Always verify edits with: `npx graphql-inspector validate && npm test`.\n- Never substitute `0` for `null` offline telemetry; use `?? null`, never `|| null`.\n- Keep I/O fields nullable and guard all agent endpoints with Trusted Documents + cost limits.",
    "flow": {
      "hu": [
        "1. MCP kliens hívja a `get_weather_report` eszközt",
        "2. Allowlist betölti a verziózott `WEATHER_DOC`-ot",
        "3. DataLoader kötegelve olvassa a szenzorokat (`0` vs `null`)",
        "4. Típusozott JSON válasz tér vissza PII nélkül"
      ],
      "en": [
        "1. MCP client invokes `get_weather_report`",
        "2. Allowlist loads versioned `WEATHER_DOC`",
        "3. DataLoader batches sensor reads preserving `0` vs `null`",
        "4. Typed JSON payload returns with PII redacted"
      ],
      "zh": [
        "1. MCP 客户端调用 `get_weather_report`",
        "2. 白名单加载版本化 `WEATHER_DOC`",
        "3. DataLoader 批量读取传感器并区分 `0` 与 `null`",
        "4. 返回脱敏后的强类型 JSON 结果"
      ]
    }
  },
  {
    "id": "bp-weather-schema",
    "tag": "WEATHER SDL",
    "tier": "free",
    "title": {
      "hu": "Weather Report `null` vs `0.0` SDL + Resolver",
      "en": "Weather Report `null` vs `0.0` SDL + Resolver",
      "zh": "气象报告 `null` 对比 `0.0` SDL 与解析器"
    },
    "summary": {
      "hu": "Tiszta GraphQL séma fagyhullám, döntetlen és teljes kimaradás (`OUTAGE`) garanciával.",
      "en": "Clean GraphQL SDL + resolver guaranteeing cold-snap, tie, and `OUTAGE` invariants.",
      "zh": "保障寒潮、平局与 `OUTAGE` 不变量的纯净 GraphQL SDL 与解析器。"
    },
    "code": "enum ReportStatus { OK OUTAGE }\ntype Station { name: String!, tempC: Float }\ntype WeatherReport {\n  status: ReportStatus!\n  onlineCount: Int!\n  stations: [Station!]!\n  warmest: Station\n}\ntype Query { weatherReport: WeatherReport! }",
    "manifest": "# scripts in package.json\n\"verify\": \"npx graphql-inspector validate 'ops/*.graphql' schema.graphql && npm test\"",
    "agentsMd": "# Weather GraphQL Invariants\n- tempC: Float is nullable (null = offline, 0.0 = freezing).\n- warmest: Station is nullable (null when status == OUTAGE).\n- Filter with s.tempC !== null, NEVER Boolean(s.tempC).",
    "flow": {
      "hu": [
        "1. Szenzorok betöltése `DataLoader`-rel (`?? null`)",
        "2. Szűrés `s.tempC !== null` (megtartja `0.0`-t!)",
        "3. Üres -> `{ status: 'OUTAGE', warmest: null }`",
        "4. Aktív -> `reduce` legmelegebb állomás"
      ],
      "en": [
        "1. Batch-load sensors via `DataLoader` (`?? null`)",
        "2. Filter `s.tempC !== null` (keeps `0.0`!)",
        "3. Empty -> `{ status: 'OUTAGE', warmest: null }`",
        "4. Active -> `reduce` warmest station"
      ],
      "zh": [
        "1. `DataLoader` 批量加载传感器（`?? null`）",
        "2. 用 `s.tempC !== null` 筛选（保留 `0.0`！）",
        "3. 空集合 -> `{ status: 'OUTAGE', warmest: null }`",
        "4. 有效集合 -> `reduce` 求出最暖站点"
      ]
    }
  },
  {
    "id": "bp-federation-router",
    "tag": "FEDERATION",
    "tier": "free",
    "title": {
      "hu": "Apollo Federation 2 Multi-Subgraph Sablon",
      "en": "Apollo Federation 2 Multi-Subgraph Blueprint",
      "zh": "Apollo Federation 2 多子图联邦蓝图"
    },
    "summary": {
      "hu": "`@key` entitások, `supergraph.yaml` és CI breaking-change ellenőrző kapu.",
      "en": "`@key` entities, `supergraph.yaml`, and CI breaking-change governance gate.",
      "zh": "`@key` 联邦实体、`supergraph.yaml` 与 CI 破坏性变更治理门禁。"
    },
    "code": "extend schema @link(url: \"https://specs.apollo.dev/federation/v2.9\", import: [\"@key\", \"@external\"])\ntype Station @key(fields: \"id\") {\n  id: ID!\n  name: String!\n  tempC: Float\n}",
    "manifest": "federation_version: =2.9.0\nsubgraphs:\n  sensors:\n    routing_url: http://sensors.svc:4001/graphql\n    schema: { file: ./subgraphs/sensors.graphql }\n  alerts:\n    routing_url: http://alerts.svc:4002/graphql\n    schema: { file: ./subgraphs/alerts.graphql }",
    "agentsMd": "# Federation Governance\n- Run `rover supergraph compose --config supergraph.yaml` in CI.\n- Always implement `__resolveReference` with DataLoader.\n- Use Expand & Contract for every schema rename.",
    "flow": {
      "hu": [
        "1. Subgraph SDL-ek verziózása",
        "2. `rover supergraph compose` CI-ben",
        "3. `graphql-inspector diff` breaking ellenőrzés",
        "4. Router zero-downtime frissítés"
      ],
      "en": [
        "1. Version subgraph SDL files",
        "2. Compose via `rover supergraph compose` in CI",
        "3. Gate breaking diffs with `graphql-inspector`",
        "4. Hot-reload Federation Router"
      ],
      "zh": [
        "1. 版本化各子图 SDL",
        "2. 在 CI 中执行 `rover supergraph compose`",
        "3. 用 `graphql-inspector` 拦截破坏性变更",
        "4. 零停机热更新联邦路由器"
      ]
    }
  },
  {
    "id": "bp-zero-trust-armor",
    "tag": "PRO SANDBOX",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust GraphQL Armor + `@redact` Gateway",
      "en": "[PRO] Zero-Trust GraphQL Armor + `@redact` Gateway",
      "zh": "[PRO] 零信任 GraphQL Armor 与 `@redact` 网关"
    },
    "summary": {
      "hu": "Trusted Documents, alias/mélység/költség limit és szerepkör-alapú PII maszkolás.",
      "en": "Trusted Documents, alias/depth/cost limits, and role-based `@redact` PII protection.",
      "zh": "可信文档白名单、别名/深度/成本上限与按角色 `@redact` 隐私脱敏。"
    },
    "code": "export const zeroTrustGateway = {\n  trustedDocumentsOnly: true,\n  maxDepth: 5,\n  maxAliases: 10,\n  maxCost: 250,\n  maxTokens: 800,\n  redactForRoles: [\"AGENT\"],\n  executionTimeoutMs: 5000\n};",
    "manifest": "# Enforced in CI & Router\nintrospection: false\nstacktraces: false\nidempotencyRequiredOnMutations: true",
    "agentsMd": "# Zero-Trust API Policy\n- Block ad-hoc queries in production (Trusted Documents only).\n- Redact all PII fields tagged @redact for AGENT tokens.\n- Enforce idempotencyKey on every state-changing mutation.",
    "flow": {
      "hu": [
        "1. Trusted Document hash ellenőrzés",
        "2. Armor (`maxAliases`, `maxDepth`, `maxCost`)",
        "3. `@auth` & `@redact` policy futtatás",
        "4. OTel error & cost metrikák exportja"
      ],
      "en": [
        "1. Verify Trusted Document hash allowlist",
        "2. Enforce Armor (`maxAliases`, `maxDepth`, `maxCost`)",
        "3. Apply `@auth` & `@redact` field policies",
        "4. Export OTel cost & error metrics"
      ],
      "zh": [
        "1. 校验可信文档哈希白名单",
        "2. 执行 Armor（别名/深度/成本限额）",
        "3. 应用 `@auth` 与 `@redact` 字段策略",
        "4. 导出 OTel 成本与错误指标"
      ]
    }
  },
  {
    "id": "bp-api-auditor",
    "tag": "PRO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm API Governance & Breaking-Change Auditor",
      "en": "[PRO] Autonomous API Governance & Breaking-Change Auditor",
      "zh": "[PRO] 自主 API 治理与破坏性变更审计器"
    },
    "summary": {
      "hu": "Teljes GraphQL + OpenAPI CI auditor séma-diff, művelet-validáció és költség-ellenőrzéssel.",
      "en": "Complete GraphQL + OpenAPI CI auditor for breaking diffs, operations, and cost bounds.",
      "zh": "涵盖 GraphQL 与 OpenAPI 的全链路破坏性比对、查询校验与成本审计器。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\nnpx graphql-inspector diff git:main:schema.graphql schema.graphql\nnpx graphql-inspector validate \"ops/*.graphql\" schema.graphql\nnpm test\necho '{\"breaking\":0,\"ops_valid\":true,\"verdict\":\"PASS\"}'",
    "manifest": "# supergraph + spectral CI matrix\naudit_targets:\n  - schema.graphql\n  - openapi.yaml\n  - supergraph.yaml",
    "agentsMd": "# Autonomous API Auditor\n- Block merge on any breaking schema diff.\n- Require contract tests for null vs 0 and outage edge cases.\n- Propose Expand & Contract steps whenever a rename is needed.",
    "flow": {
      "hu": [
        "1. `graphql-inspector diff` vs `main`",
        "2. Összes kliens-művelet AST ellenőrzése",
        "3. Auth, komplexitás és Weather tesztek",
        "4. Strukturált JSON governance ítélet"
      ],
      "en": [
        "1. `graphql-inspector diff` against `main`",
        "2. AST validate all client operations",
        "3. Run auth, complexity, and Weather contract tests",
        "4. Emit structured JSON governance verdict"
      ],
      "zh": [
        "1. 对比 `main` 执行 `graphql-inspector diff`",
        "2. AST 校验全部客户端操作",
        "3. 运行鉴权、复杂度与气象契约测试",
        "4. 输出结构化 JSON 治理裁决"
      ]
    }
  }
];
