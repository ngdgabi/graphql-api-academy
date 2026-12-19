window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "schema-evolution",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Verziómentes séma-evolúció (Expand & Contract)",
      "en": "Versionless Schema Evolution (Expand & Contract)",
      "zh": "无版本演进（扩展-收缩模式）"
    },
    "summary": {
      "hu": "Kerüld a `/v1`, `/v2` végpontokat: adj hozzá új mezőt, `@deprecated`-del vezesd ki a régit, és mérd a lecsengését.",
      "en": "Avoid `/v1`/`/v2` URLs: expand with new fields, deprecate old ones, and contract once usage hits zero.",
      "zh": "告别 `/v1`/`/v2` URL：先新增字段，再标记 `@deprecated`，待调用归零后收缩删除。"
    },
    "agenticNote": {
      "hu": "Az ágens-kliensek zökkenőmentesen működnek tovább a migrációs ablak teljes ideje alatt.",
      "en": "Agent clients continue operating without downtime across the entire migration window.",
      "zh": "智能体客户端在整个迁移窗口期零停机平滑过渡。"
    },
    "code": "type Station {\n  id: ID!\n  temp: Float @deprecated(reason: \"Use tempC (explicit Celsius unit)\")\n  tempC: Float\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "phase1",
            "v": "Expand + Deprecate"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindkét mező együtt él, míg minden kliens átáll `tempC`-re.",
          "en": "Both fields coexist while clients migrate to `tempC`.",
          "zh": "新旧字段共存，直至全部客户端迁移至 `tempC`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "phase2",
            "v": "Contract at 0 hits"
          }
        ],
        "out": [
          "Field telemetry: Station.temp = 0 req/7d -> safe to remove"
        ],
        "explain": {
          "hu": "Ha a telemetria 0 hívást mutat, a `graphql-inspector` engedi a tiszta kivezetést.",
          "en": "Once field usage drops to 0, remove cleanly in the contract phase.",
          "zh": "待字段调用遥测归零后再进入收缩阶段安全移除。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az Expand & Contract séma-evolúció első lépése, ha át szeretnél nevezni egy mezőt?",
        "en": "What is step 1 of Expand & Contract when renaming a GraphQL field?",
        "zh": "采用扩展-收缩模式重命名 GraphQL 字段时，第一步是什么？"
      },
      "opts": [
        {
          "hu": "Add hozzá az új mezőt, tartsd meg a régit `@deprecated`-del, és mérd a használatát",
          "en": "Add the new field, keep the old field marked `@deprecated`, and track usage",
          "zh": "新增新字段，保留旧字段并标记 `@deprecated`，同时监控使用率"
        },
        {
          "hu": "Töröld a régit és indíts `/v2/graphql`-t",
          "en": "Delete the old field and launch `/v2/graphql`",
          "zh": "直接删除旧字段并新建 `/v2/graphql`"
        },
        {
          "hu": "Állítsd le a szervert",
          "en": "Shut down the server",
          "zh": "停机维护"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a mobilappok és integrációk sosem törnek el frissítéskor.",
        "en": "Protects older mobile apps and external integrations seamlessly.",
        "zh": "完美保护存量移动端与外部集成不中断。"
      }
    }
  },
  {
    "id": "otel-graphql",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "OpenTelemetry megfigyelhetőség GraphQL-ben",
      "en": "OpenTelemetry Tracing for GraphQL",
      "zh": "GraphQL 的 OpenTelemetry 可观测性"
    },
    "summary": {
      "hu": "Mérj művelet- és resolver-szintű P99 késleltetést, hibaráta- és cache-találati metrikákat.",
      "en": "Track per-operation and per-resolver P99 latency, error codes, and DataLoader batch efficiency.",
      "zh": "按操作名与解析器维度追踪 P99 延迟、错误码与 DataLoader 批处理命中率。"
    },
    "agenticNote": {
      "hu": "GraphQL-ben a HTTP státusz gyakran 200 marad hiba esetén is — ezért az `errors` tömböt külön OTel metrikaként kell figyelni!",
      "en": "GraphQL often returns HTTP 200 even with partial errors — always alert on OTel GraphQL error counters!",
      "zh": "GraphQL 局部出错时 HTTP 状态常仍为 200，因此必须对 GraphQL 错误计数器单独告警！"
    },
    "code": "# OTel Span Attributes:\n# graphql.operation.name = \"GetWeatherReport\"\n# graphql.operation.type = \"query\"\n# graphql.error.count    = 0\n# db.dataloader.batches  = 1",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "op",
            "v": "GetWeatherReport"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Műveletnév alapján szétbontható a P99 minden egyes képernyőre.",
          "en": "Operation name breaks down P99 latency per product view.",
          "zh": "按操作名拆分每个业务视图的 P99 延迟。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "errors",
            "v": "0"
          },
          {
            "k": "batches",
            "v": "1"
          }
        ],
        "out": [
          "OTel span exported: GetWeatherReport 4.2ms (1 batch, 0 errors)"
        ],
        "explain": {
          "hu": "A `db.dataloader.batches` azonnal leleplezi az N+1 regressziókat!",
          "en": "`db.dataloader.batches` catches N+1 regressions immediately in staging!",
          "zh": "`db.dataloader.batches` 可在预发环境秒级揪出 N+1 回归！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért nem elég csak az HTTP 5xx arányt figyelni egy GraphQL API-n?",
        "en": "Why is monitoring only HTTP 5xx status codes insufficient for GraphQL APIs?",
        "zh": "为什么在 GraphQL API 上仅监控 HTTP 5xx 状态码远远不够？"
      },
      "opts": [
        {
          "hu": "Mert a GraphQL végrehajtási hibák gyakran HTTP 200 válasz `errors` tömbjében érkeznek",
          "en": "Because GraphQL execution errors are often returned inside the `errors` array with HTTP 200",
          "zh": "因为 GraphQL 执行错误常随 HTTP 200 一起放在 `errors` 数组中返回"
        },
        {
          "hu": "Mert a GraphQL csak 404-et használ",
          "en": "GraphQL only returns 404",
          "zh": "GraphQL 只返回 404"
        },
        {
          "hu": "Mert nincs naplózás",
          "en": "There is no logging",
          "zh": "没有日志"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig regisztrálj `graphql.error.count` és `extensions.code` metrikákat.",
        "en": "Always instrument `graphql.error.count` grouped by `extensions.code`.",
        "zh": "务必按 `extensions.code` 分组采集 `graphql.error.count`。"
      }
    }
  },
  {
    "id": "rest-rfc9457",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "REST/OpenAPI tervezés: RFC 9457 Problem Details",
      "en": "REST/OpenAPI Craft: RFC 9457 Problem Details",
      "zh": "REST/OpenAPI 规范：RFC 9457 问题详情"
    },
    "summary": {
      "hu": "Adj egységes `application/problem+json` hibaválaszokat minden REST/OpenAPI végponton.",
      "en": "Return standardized `application/problem+json` errors across all REST/OpenAPI endpoints.",
      "zh": "在所有 REST/OpenAPI 端点统一返回标准 `application/problem+json` 错误体。"
    },
    "agenticNote": {
      "hu": "Az egységes `type`, `status`, `detail` mezők révén az ágensek ugyanazzal a hibakezelővel kezelik minden szolgáltatásodat.",
      "en": "Uniform `type`, `status`, and `detail` fields let agents handle errors identically across services.",
      "zh": "统一的 `type`、`status`、`detail` 字段让智能体用同一套逻辑处理跨服务报错。"
    },
    "code": "HTTP/1.1 422 Unprocessable Content\nContent-Type: application/problem+json\n\n{\n  \"type\": \"https://api.ngd.dev/errors/invalid-temp\",\n  \"title\": \"Invalid temperature reading\",\n  \"status\": 422,\n  \"detail\": \"tempC must be a finite number or null\"\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "mime",
            "v": "application/problem+json"
          }
        ],
        "out": [],
        "explain": {
          "hu": "RFC 9457 szabványos médiatípus API hibákhoz.",
          "en": "RFC 9457 standard media type for machine-readable API errors.",
          "zh": "RFC 9457 定义的机器可读 API 错误媒体类型。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "detail",
            "v": "actionable"
          }
        ],
        "out": [
          "Client & Agent parsed RFC 9457 problem (status 422)"
        ],
        "explain": {
          "hu": "Konkrét, cselekvésre alkalmas hibaüzenet embernek és AI-nak egyaránt.",
          "en": "Clear, actionable diagnostics for both humans and AI agents.",
          "zh": "同时对人类与 AI 智能体清晰可执行的错误诊断。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Content-Type jelzi az RFC 9457 Problem Details hibaválaszt?",
        "en": "Which Content-Type identifies an RFC 9457 Problem Details payload?",
        "zh": "哪个 Content-Type 标识 RFC 9457 Problem Details 响应？"
      },
      "opts": [
        {
          "hu": "`application/problem+json`",
          "en": "`application/problem+json`",
          "zh": "`application/problem+json`"
        },
        {
          "hu": "`text/plain`",
          "en": "`text/plain`",
          "zh": "`text/plain`"
        },
        {
          "hu": "`image/svg+xml`",
          "en": "`image/svg+xml`",
          "zh": "`image/svg+xml`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kerüld az egyedi, minden végponton eltérő `{ err }`, `{ error }`, `{ msg }` struktúrákat.",
        "en": "Eliminates inconsistent ad-hoc `{ err }` / `{ msg }` error formats.",
        "zh": "彻底告别各接口五花八门的 `{ err }` / `{ msg }` 错误结构。"
      }
    }
  },
  {
    "id": "openapi-validation",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "OpenAPI 3.1 séma-első tervezés & Spectral lint",
      "en": "OpenAPI 3.1 Schema-First & Spectral Lint",
      "zh": "OpenAPI 3.1 契约优先与 Spectral 检查"
    },
    "summary": {
      "hu": "Írd meg előbb az OpenAPI 3.1 szerződést `type: [\"number\", \"null\"]` JSON Schema támogatással!",
      "en": "Author OpenAPI 3.1 specs first with native JSON Schema `type: [\"number\", \"null\"]` support!",
      "zh": "先写 OpenAPI 3.1 契约，原生支持 JSON Schema `type: [\"number\", \"null\"]`！"
    },
    "agenticNote": {
      "hu": "Az OpenAPI 3.1 100%-ban kompatibilis a JSON Schema 2020-12-vel — közvetlenül konvertálható LLM/MCP tool sémává!",
      "en": "OpenAPI 3.1 aligns 100% with JSON Schema 2020-12, converting straight into LLM/MCP tool schemas!",
      "zh": "OpenAPI 3.1 与 JSON Schema 2020-12 100% 对齐，可直接转为 LLM/MCP 工具定义！"
    },
    "code": "openapi: 3.1.0\ncomponents:\n  schemas:\n    Station:\n      type: object\n      required: [id, name, tempC]\n      properties:\n        id: { type: string }\n        name: { type: string }\n        tempC: { type: [\"number\", \"null\"] }",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "spec",
            "v": "OpenAPI 3.1"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Teljes JSON Schema 2020-12 támogatás.",
          "en": "Full native JSON Schema 2020-12 compatibility.",
          "zh": "原生兼容 JSON Schema 2020-12。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "tempC",
            "v": "number | null"
          }
        ],
        "out": [
          "Spectral lint: 0 errors; JSON Schema ready for MCP"
        ],
        "explain": {
          "hu": "`[\"number\", \"null\"]` egzaktul elkülöníti a `null` offline állapotot a `0`-tól!",
          "en": "`[\"number\", \"null\"]` cleanly distinguishes `null` (offline) from `0`!",
          "zh": "`[\"number\", \"null\"]` 精确区分 `null`（离线）与 `0`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az OpenAPI 3.1 egyik legnagyobb újítása AI/MCP szempontból?",
        "en": "What makes OpenAPI 3.1 especially convenient for AI & MCP tool generation?",
        "zh": "OpenAPI 3.1 哪项特性对 AI 与 MCP 工具生成尤其友好？"
      },
      "opts": [
        {
          "hu": "100%-ban kompatibilis a JSON Schema 2020-12 szabvánnyal (pl. `type: [\"number\", \"null\"]`)",
          "en": "100% aligned with JSON Schema 2020-12 (e.g. `type: [\"number\", \"null\"]`)",
          "zh": "与 JSON Schema 2020-12 100% 对齐（如 `type: [\"number\", \"null\"]`）"
        },
        {
          "hu": "Eltörli a JSON-t",
          "en": "Removes JSON",
          "zh": "取消 JSON"
        },
        {
          "hu": "Csak XML-t támogat",
          "en": "Supports only XML",
          "zh": "仅支持 XML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így egyetlen OpenAPI 3.1 leírásból generálható SDK, dokumentáció ÉS MCP tool definíció.",
        "en": "One OpenAPI 3.1 spec powers SDKs, docs, and MCP tool schemas together.",
        "zh": "一份 OpenAPI 3.1 即可同时驱动 SDK、文档与 MCP 工具定义。"
      }
    }
  },
  {
    "id": "webhooks-hmac",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Webhook biztonság: HMAC aláírás & Replay védelem",
      "en": "Webhook Security: HMAC Signatures & Replay Defense",
      "zh": "Webhook 安全：HMAC 签名与防重放"
    },
    "summary": {
      "hu": "Ellenőrizd az aláírást konstans idejű `timingSafeEqual`-lel és 5 perces időbélyeg-ablakkal!",
      "en": "Verify HMAC-SHA256 signatures with `timingSafeEqual` and a 5-minute timestamp replay window!",
      "zh": "用恒定时间 `timingSafeEqual` 校验 HMAC-SHA256 签名，并附加 5 分钟防重放窗口！"
    },
    "agenticNote": {
      "hu": "Eseményvezérelt ágens-webhookoknál ez megakadályozza a hamisított trigger-injekciókat.",
      "en": "Stops spoofed webhook triggers from invoking autonomous agent workflows.",
      "zh": "阻断伪造 Webhook 触发自主智能体工作流。"
    },
    "code": "const expected = crypto.createHmac(\"sha256\", secret)\n  .update(`${ts}.${rawBody}`).digest();\nconst ok = Math.abs(now - ts) < 300 &&\n  crypto.timingSafeEqual(expected, Buffer.from(sig, \"hex\"));",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "signed",
            "v": "ts + rawBody"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az időbélyeget is beleírjuk az HMAC-be, így nem játszható vissza régi kérés.",
          "en": "Including timestamp in the HMAC payload prevents replay tampering.",
          "zh": "将时间戳纳入 HMAC 计算，防止旧请求重放篡改。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "compare",
            "v": "timingSafeEqual"
          }
        ],
        "out": [
          "Webhook verified (skew=2s, HMAC valid)"
        ],
        "explain": {
          "hu": "A konstans idejű összehasonlítás kizárja az időzítés-alapú (timing) támadásokat.",
          "en": "Constant-time comparison defeats side-channel timing attacks.",
          "zh": "恒定时间比较彻底防御时序侧信道攻击。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kell `crypto.timingSafeEqual`-t használni sima `===` helyett HMAC aláírásnál?",
        "en": "Why use `crypto.timingSafeEqual` instead of `===` when checking HMAC signatures?",
        "zh": "校验 HMAC 签名时为什么必须用 `crypto.timingSafeEqual` 而非 `===`？"
      },
      "opts": [
        {
          "hu": "Megakadályozza a bájt-szintű időzítés-alapú (timing) aláírás-kitalálást",
          "en": "Prevents timing side-channel attacks that leak signature bytes",
          "zh": "防止通过响应时间差逐字节猜解签名的时序攻击"
        },
        {
          "hu": "Rövidebb a szintaxis",
          "en": "Shorter syntax",
          "zh": "语法更短"
        },
        {
          "hu": "A `===` nem működik sztringeken",
          "en": "`===` doesn't work on strings",
          "zh": "`===` 不能比字符串"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Párosítsd 5 perces timestamp ellenőrzéssel a replay támadások ellen.",
        "en": "Pair with a 5-minute timestamp tolerance to stop replay attacks.",
        "zh": "配合 5 分钟时间戳窗口共同防御重放攻击。"
      }
    }
  },
  {
    "id": "bff-pattern",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "GraphQL mint BFF (Backend for Frontend)",
      "en": "GraphQL as Backend-for-Frontend (BFF)",
      "zh": "以 GraphQL 构建 BFF（面向前端的后端）"
    },
    "summary": {
      "hu": "Aggregálj több belső mikroszolgáltatást egyetlen típusozott kérésbe párhuzamos `Promise.all` hívásokkal.",
      "en": "Aggregate multiple internal services into one typed round-trip with parallel fan-out.",
      "zh": "用并行扇出将多个内部微服务聚合为单次强类型往返。"
    },
    "agenticNote": {
      "hu": "Mobil kliensek és AI ágensek 6 lassú REST hívás helyett 1 tömör GraphQL kéréssel megkapják a teljes kontextust.",
      "en": "Mobile apps and AI agents replace 6 chatty REST calls with 1 compact GraphQL round-trip.",
      "zh": "移动端与 AI 智能体用 1 次紧凑 GraphQL 查询替代 6 次繁琐 REST 往返。"
    },
    "code": "// BFF resolver fans out to 2 microservices in parallel:\nconst [weather, alerts] = await Promise.all([\n  ctx.sensorsApi.fetchAll(),\n  ctx.alertsApi.fetchActive()\n]);\nreturn { weather, alerts };",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "fanout",
            "v": "parallel"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A párhuzamos hívás felezi a teljes válaszidőt a soros kérésekhez képest.",
          "en": "Parallel fan-out cuts latency to `max(t1, t2)` instead of `t1 + t2`.",
          "zh": "并行扇出将总延迟压缩为 `max(t1, t2)` 而非串行叠加。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "roundtrips",
            "v": "1 client call"
          }
        ],
        "out": [
          "BFF aggregated sensors + alerts in 14ms"
        ],
        "explain": {
          "hu": "A kliens pontosan a UI-hoz vagy ágenshez szükséges mezőket kapja meg.",
          "en": "Delivers only the exact fields requested by the client.",
          "zh": "精准返回客户端所需字段，无多余字节。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyorsítja a GraphQL BFF a mobil és ágens klienseket?",
        "en": "Why does a GraphQL BFF speed up mobile and agent clients?",
        "zh": "为什么 GraphQL BFF 能显著加速移动端与智能体客户端？"
      },
      "opts": [
        {
          "hu": "Egyetlen hálózati körben (round-trip) adja vissza pontosan a kért, több szolgáltatásból összeállított adatokat",
          "en": "Returns exact cross-service data in one round-trip with zero overfetching",
          "zh": "单次网络往返精准聚合跨服务字段，消除冗余传输"
        },
        {
          "hu": "Törli a TCP-t",
          "en": "Removes TCP",
          "zh": "去除 TCP"
        },
        {
          "hu": "Kikapcsolja a TLS-t",
          "en": "Disables TLS",
          "zh": "禁用 TLS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kevesebb hálózati kör + kisebb JSON = gyorsabb UX és kevesebb LLM token.",
        "en": "Fewer round-trips + smaller JSON = faster UI and fewer LLM tokens.",
        "zh": "更少往返 + 更小 JSON = 更快体验与更省 LLM Token。"
      }
    }
  },
  {
    "id": "schema-directives-custom",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Saját séma-direktívák (`@redact`, `@timeout`)",
      "en": "Custom Directives (`@redact`, `@timeout`)",
      "zh": "自定义 Schema 指令（`@redact`、`@timeout`）"
    },
    "summary": {
      "hu": "Alkalmazz keresztmetszeti szabályokat deklaratívan a sémán PII maszkoláshoz és mező-időkorláthoz.",
      "en": "Apply cross-cutting PII redaction and per-field timeouts declaratively via schema directives.",
      "zh": "通过声明式 Schema 指令统一施加 PII 脱敏与字段级超时。"
    },
    "agenticNote": {
      "hu": "A `@redact(for: AGENT)` megakadályozza, hogy érzékeny e-mail vagy kártyaszám valaha az LLM kontextusba kerüljön!",
      "en": "`@redact(for: AGENT)` guarantees PII never leaks into LLM context windows!",
      "zh": "`@redact(for: AGENT)` 确保个人隐私字段绝不流入 LLM 上下文窗口！"
    },
    "code": "directive @redact(roles: [Role!]!) on FIELD_DEFINITION\ntype Operator {\n  id: ID!\n  name: String!\n  email: String @redact(roles: [AGENT])\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "directive",
            "v": "@redact"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A séma-transzformátor becsomagolja a jelölt mező resolverét.",
          "en": "Schema transformer wraps the annotated field resolver cleanly.",
          "zh": "Schema 转换器自动包装带指令字段的解析器。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "caller",
            "v": "AGENT"
          }
        ],
        "out": [
          "{ id: 'op-1', name: 'Eva', email: '[REDACTED]' }"
        ],
        "explain": {
          "hu": "Az ágens biztonságosan látja az operátor nevét, de az e-mail címe maszkolva marad.",
          "en": "Agent sees operator name while `email` stays redacted automatically.",
          "zh": "智能体可见姓名，而 `email` 自动脱敏。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a deklaratív `@redact(roles: [AGENT])` direktíva előnye a resolverenkénti kézi `if`-ekkel szemben?",
        "en": "Why prefer a declarative `@redact(roles: [AGENT])` directive over ad-hoc `if` checks inside resolvers?",
        "zh": "相比在各解析器手写 `if`，声明式 `@redact(roles: [AGENT])` 指令有何优势？"
      },
      "opts": [
        {
          "hu": "Központilag auditálható a sémában és minden jelölt mezőn egységesen érvényesül",
          "en": "Auditable right in the SDL and enforced uniformly across every tagged field",
          "zh": "直接在 SDL 中可审计，并在所有标记字段上统一强制执行"
        },
        {
          "hu": "Kikapcsolja a típusellenőrzést",
          "en": "Disables type checking",
          "zh": "关闭类型检查"
        },
        {
          "hu": "Csak REST-ben működik",
          "en": "REST only",
          "zh": "仅限 REST"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A PII-védelem így nem felejtődhet el egyetlen új resolverben sem.",
        "en": "Prevents forgotten PII checks when adding new resolvers.",
        "zh": "避免新增解析器时遗漏隐私脱敏。"
      }
    }
  },
  {
    "id": "schema-registry",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Séma Registry és CI ellenőrzési folyamat",
      "en": "Schema Registry & CI Governance Pipeline",
      "zh": "Schema Registry 与 CI 治理流水线"
    },
    "summary": {
      "hu": "Vesd össze minden PR sémáját a valós forgalmi műveletekkel (operation checks) kiadás előtt.",
      "en": "Run schema checks against real production operation telemetry before merging any PR.",
      "zh": "合并 PR 前结合线上真实查询遥测执行 Schema 兼容性校验。"
    },
    "agenticNote": {
      "hu": "Így egy 3 hónapja nem használt `@deprecated` mezőt bizonyítottan 0 kockázattal törölhetsz.",
      "en": "Proves with real production telemetry that a deprecated field has 0 active callers before deletion.",
      "zh": "基于线上真实遥测证明废弃字段调用量为 0 后再安全删除。"
    },
    "code": "# CI Schema Check:\n# 1. SDL syntax & lint\n# 2. Breaking diff vs production registry\n# 3. Live operation impact check (last 7d)\nnpx graphql-inspector diff prod.graphql schema.graphql",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "registry",
            "v": "prod baseline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az éles registry-hez hasonlítja az új PR sémát.",
          "en": "Compares PR schema directly against the live production baseline.",
          "zh": "将 PR Schema 与线上生产基线直接比对。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "impact",
            "v": "0 impacted ops"
          }
        ],
        "out": [
          "Registry check PASS: 0 breaking changes, 0 impacted live operations"
        ],
        "explain": {
          "hu": "0 érintett élő művelet = biztonságos merge.",
          "en": "Zero impacted live operations unlocks safe merge.",
          "zh": "零受影响线上查询，安全放行合并。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért értékesebb az éles forgalmi művelet-ellenőrzés (operation check) a puszta statikus diffnél?",
        "en": "Why is checking against live operation telemetry even stronger than a static schema diff?",
        "zh": "为什么结合线上真实操作遥测校验比纯静态 diff 更强？"
      },
      "opts": [
        {
          "hu": "Pontos választ ad arra, hogy valódi kliensek használják-e még a módosítani kívánt mezőt",
          "en": "Proves whether any real live client actually still queries the field being changed",
          "zh": "能准确证明线上是否还有真实客户端在调用待改字段"
        },
        {
          "hu": "Nincs szükség sémára",
          "en": "Eliminates schemas",
          "zh": "不需要 Schema"
        },
        {
          "hu": "Automatikusan javítja a frontendet",
          "en": "Auto-fixes frontends",
          "zh": "自动修复前端"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tényekre épülő API governance találgatás helyett.",
        "en": "Evidence-based API governance instead of guesswork.",
        "zh": "以数据事实替代拍脑袋的 API 治理。"
      }
    }
  },
  {
    "id": "http-graphql-spec",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "GraphQL-over-HTTP specifikáció és státuszkódok",
      "en": "GraphQL-over-HTTP Spec & Status Codes",
      "zh": "GraphQL-over-HTTP 规范与状态码"
    },
    "summary": {
      "hu": "Támogasd az `application/graphql-response+json` fejlécet és a helyes 400 vs 200 hibaszemantikát.",
      "en": "Adopt `application/graphql-response+json` for proper HTTP 400 validation errors vs 200 partial data.",
      "zh": "支持 `application/graphql-response+json` 以规范区分 HTTP 400 校验错与 200 部分数据。"
    },
    "agenticNote": {
      "hu": "A szabványos HTTP státuszok segítenek a load balancereknek és az ágens SDK-knak helyesen újrapróbálkozni.",
      "en": "Proper HTTP status codes let load balancers and agent SDKs classify client vs server errors accurately.",
      "zh": "规范的 HTTP 状态码让负载均衡器与智能体 SDK 准确区分客户端与服务端错误。"
    },
    "code": "Accept: application/graphql-response+json\nContent-Type: application/json\n# Invalid syntax/validation -> HTTP 400\n# Valid query with partial data -> HTTP 200",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "accept",
            "v": "graphql-response+json"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az új GraphQL-over-HTTP specifikáció opt-in médiatípusa.",
          "en": "Modern GraphQL-over-HTTP spec opt-in media type.",
          "zh": "现代 GraphQL-over-HTTP 规范推荐的媒体类型。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "400 vs 200",
            "v": "spec compliant"
          }
        ],
        "out": [
          "HTTP 400 on malformed query; HTTP 200 on executed response"
        ],
        "explain": {
          "hu": "Szintaktikai hiba 400-at kap, így a kliens nem próbálja újra feleslegesen!",
          "en": "Malformed queries get HTTP 400 so clients never blindly retry them!",
          "zh": "语法错误直接返 400，客户端绝不会盲目重试！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen HTTP státuszkódot ad vissza az `application/graphql-response+json` specifikáció hibás szintaxisú query-re?",
        "en": "Under `application/graphql-response+json`, what HTTP status should a syntax-invalid query return?",
        "zh": "在 `application/graphql-response+json` 规范下，语法错误的查询应返回什么 HTTP 状态码？"
      },
      "opts": [
        {
          "hu": "HTTP 400 (Bad Request)",
          "en": "HTTP 400 (Bad Request)",
          "zh": "HTTP 400（Bad Request）"
        },
        {
          "hu": "HTTP 201",
          "en": "HTTP 201",
          "zh": "HTTP 201"
        },
        {
          "hu": "HTTP 503",
          "en": "HTTP 503",
          "zh": "HTTP 503"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A végrehajtás előtt elbukó kérések 4xx kódot kapnak a modern specifikációban.",
        "en": "Requests failing before execution receive 4xx in the modern spec.",
        "zh": "在执行前失败的请求在现代规范中返回 4xx。"
      }
    }
  },
  {
    "id": "llm-schema-prompting",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "SDL séma mint tömör LLM kontextus",
      "en": "GraphQL SDL as Compact LLM Context",
      "zh": "以 GraphQL SDL 作为紧凑 LLM 上下文"
    },
    "summary": {
      "hu": "A GraphQL SDL 3–5x tömörebb token-számban, mint a nyers OpenAPI YAML — tökéletes LLM tool kontextus!",
      "en": "GraphQL SDL uses 3–5x fewer tokens than verbose OpenAPI YAML — ideal for LLM planning contexts!",
      "zh": "GraphQL SDL 相比冗长 OpenAPI YAML 节省 3–5 倍 Token，是绝佳的 LLM 规划上下文！"
    },
    "agenticNote": {
      "hu": "Csak a releváns subgraph SDL szeletét add át a modellnek, majd futtasd át AST-validátoron.",
      "en": "Pass only the relevant SDL slice to the model and validate its generated query AST before execution.",
      "zh": "仅向模型提供相关 SDL 片段，并在执行前用 AST 校验其生成的查询。"
    },
    "code": "# Compact SDL slice (~45 tokens):\ntype Station { id: ID!, name: String!, tempC: Float }\ntype WeatherReport { status: String!, warmest: Station }\ntype Query { weatherReport: WeatherReport! }",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "tokens",
            "v": "~45 tokens"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minimális token-költség mellett pontosan leírja a típusokat és a nullability-t.",
          "en": "Conveys full types and nullability at minimal token cost.",
          "zh": "以极低 Token 成本精准传递完整类型与可空约束。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "validate",
            "v": "AST checked"
          }
        ],
        "out": [
          "LLM generated query validated cleanly against SDL (0 hallucinations)"
        ],
        "explain": {
          "hu": "Bármelyik hallucinált mezőnév azonnal fennakad a GraphQL `validate(schema, ast)` kapun!",
          "en": "Any hallucinated field name is instantly rejected by `validate(schema, ast)`!",
          "zh": "任何幻觉字段名都会被 `validate(schema, ast)` 瞬间拦截！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan kapod el 100%-os biztonsággal, ha egy LLM nem létező GraphQL mezőnevet hallucinál?",
        "en": "How do you catch 100% of LLM-hallucinated GraphQL field names before execution?",
        "zh": "如何在执行前 100% 拦截 LLM 幻觉生成的 GraphQL 字段名？"
      },
      "opts": [
        {
          "hu": "Futtasd a GraphQL `validate(schema, parse(query))` AST ellenőrzést végrehajtás előtt",
          "en": "Run GraphQL `validate(schema, parse(query))` AST validation before execution",
          "zh": "在执行前运行 GraphQL `validate(schema, parse(query))` AST 校验"
        },
        {
          "hu": "Kérd meg udvariasan a promptban",
          "en": "Ask politely in the prompt",
          "zh": "仅在提示词里礼貌提醒"
        },
        {
          "hu": "Futtasd le vakon élesben",
          "en": "Run it blindly in prod",
          "zh": "直接在线上盲跑"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A determinisztikus AST validáció a GraphQL egyik legnagyobb szuperereje ágenseknél.",
        "en": "Deterministic AST validation is GraphQL's superpower for reliable agents.",
        "zh": "确定性 AST 校验是 GraphQL 赋能高可靠智能体的超能力。"
      }
    }
  },
  {
    "id": "llm-structured-resolvers",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált AI mező-resolverek (`@defer` + Schema)",
      "en": "Structured AI Field Resolvers (`@defer` + Schema)",
      "zh": "结构化 AI 字段解析器（`@defer` + Schema）"
    },
    "summary": {
      "hu": "Integrálj LLM-összegzést külön nullable mezőként, időkorláttal és fallbackkel, hogy ne lassítsa a fő adatot.",
      "en": "Expose LLM summaries as optional nullable fields with strict timeouts so core telemetry stays fast.",
      "zh": "将 LLM 摘要暴露为带硬超时的可选可空字段，绝不拖慢核心遥测数据。"
    },
    "agenticNote": {
      "hu": "Ha a modell API lassú vagy elérhetetlen, csak `aiSummary` lesz `null`, az élő hőmérséklet 4 ms alatt megérkezik.",
      "en": "If the LLM provider times out, only `aiSummary` resolves to `null` while core readings stay 4ms fast.",
      "zh": "即使大模型超时，也仅 `aiSummary` 为 `null`，核心温度数据仍在 4ms 内返回。"
    },
    "code": "type WeatherReport {\n  status: ReportStatus!\n  warmest: Station\n  aiBrief: String  # Optional, timeout-guarded LLM summary\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "core",
            "v": "4ms deterministic"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A determinisztikus alapmezők sosem várnak az LLM-re, ha a kliens nem kéri az `aiBrief`-et.",
          "en": "Core fields never invoke the LLM when the client omits `aiBrief`.",
          "zh": "当客户端不请求 `aiBrief` 时，根本不会触发 LLM 调用。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "aiBrief",
            "v": "nullable + timeout"
          }
        ],
        "out": [
          "aiBrief resolved cleanly (or null on 3s timeout)"
        ],
        "explain": {
          "hu": "GraphQL mező-szelektivitása pénzt spórol: csak akkor fut LLM, ha a query tényleg kéri!",
          "en": "GraphQL field selection saves LLM spend: the model runs ONLY when selected!",
          "zh": "GraphQL 按需字段机制直接省钱：仅当查询选中该字段时才调用 LLM！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gazdaságos egy LLM mezőt külön GraphQL mezőként (`aiBrief: String`) felvenni?",
        "en": "Why is placing an LLM summary on its own GraphQL field (`aiBrief: String`) cost-efficient?",
        "zh": "将 LLM 摘要单独设为 GraphQL 字段（`aiBrief: String`）为何非常省钱？"
      },
      "opts": [
        {
          "hu": "A resolver csak akkor hívja meg az LLM-et, ha a kliens kifejezetten beleírta az `aiBrief` mezőt a query-be",
          "en": "The resolver invokes the LLM ONLY when a client explicitly selects `aiBrief`",
          "zh": "仅当客户端在查询中显式选中 `aiBrief` 时，解析器才会调用 LLM"
        },
        {
          "hu": "Ingyenessé teszi a tokent",
          "en": "Makes tokens free",
          "zh": "让 Token 免费"
        },
        {
          "hu": "Soha nem fut le",
          "en": "It never runs",
          "zh": "永远不会执行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A mezőszintű lusta végrehajtás (lazy field resolution) hatalmas előny REST-hez képest.",
        "en": "Lazy field resolution avoids paying for expensive AI computations unused by the client.",
        "zh": "字段级惰性解析避免为客户端未使用的昂贵 AI 计算买单。"
      }
    }
  },
  {
    "id": "llm-eval-queries",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "NL-to-GraphQL Eval & Pontossági Teszt",
      "en": "NL-to-GraphQL Eval & Validation Harness",
      "zh": "自然语言转 GraphQL 评测集与校验"
    },
    "summary": {
      "hu": "Mérd az NL-to-GraphQL ágens pontosságát 3 kapuval: szintaxis (`parse`), séma (`validate`), és eredmény-egyezés.",
      "en": "Grade NL-to-GraphQL agents on 3 gates: `parse` syntax, `validate` schema, and exact result equality.",
      "zh": "用三道门禁评测 NL-to-GraphQL 智能体：`parse` 语法、`validate` Schema 与执行结果比对。"
    },
    "agenticNote": {
      "hu": "A 3-lépcsős eval pontosan megmutatja, hogy szintaktikai, séma- vagy logikai hibát ejtett-e a modell.",
      "en": "The 3-stage rubric isolates syntax, schema-hallucination, and semantic accuracy cleanly.",
      "zh": "三段式评测精准区分语法错误、Schema 幻觉与语义偏差。"
    },
    "code": "const doc = parse(candidateQuery);\nconst errors = validate(schema, doc);\nassert.equal(errors.length, 0);\nconst exec = await execute({ schema, document: doc, contextValue });",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "gate1",
            "v": "parse OK"
          }
        ],
        "out": [],
        "explain": {
          "hu": "1. kapu: érvényes GraphQL nyelvtan.",
          "en": "Gate 1 verifies valid GraphQL grammar.",
          "zh": "门禁 1：验证 GraphQL 语法合法。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gate2",
            "v": "0 schema errors"
          }
        ],
        "out": [
          "Eval case #12: syntax=OK, schema=OK, semantic=PASS"
        ],
        "explain": {
          "hu": "2. kapu: minden mező és argumentum létezik a sémában; 3. kapu: valós futtatási eredmény.",
          "en": "Gate 2 checks types/fields against schema; Gate 3 asserts runtime output.",
          "zh": "门禁 2 校验字段与类型；门禁 3 断言运行时结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a 3 determinisztikus ellenőrzési fokozat NL-to-GraphQL eval teszteknél?",
        "en": "What are the 3 deterministic grading gates for NL-to-GraphQL evals?",
        "zh": "NL-to-GraphQL 评测的 3 道确定性门禁是什么？"
      },
      "opts": [
        {
          "hu": "1) `parse` (szintaxis), 2) `validate(schema, doc)` (séma), 3) `execute` (várt válasz egyezés)",
          "en": "1) `parse` (syntax), 2) `validate(schema, doc)` (schema), 3) `execute` (expected result)",
          "zh": "1) `parse`（语法），2) `validate(schema, doc)`（Schema），3) `execute`（期望结果）"
        },
        {
          "hu": "Csak karakterszám-mérés",
          "en": "Character count only",
          "zh": "仅统计字符数"
        },
        {
          "hu": "Véletlen pontozás",
          "en": "Random scoring",
          "zh": "随机打分"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A determinisztikus GraphQL eval teljesen reprodukálható CI-ben.",
        "en": "Deterministic GraphQL evals run reliably on every prompt or model change.",
        "zh": "确定性 GraphQL 评测在每次提示词或模型变更时均可复现。"
      }
    }
  },
  {
    "id": "weather-1-sdl",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 1: Időjárás SDL (`Float` `null` vs `0.0`)",
      "en": "Weather 1: Weather SDL (`Float` `null` vs `0.0`)",
      "zh": "气象站 1：气象 SDL（`Float` `null` 对比 `0.0`）"
    },
    "summary": {
      "hu": "Tervezd meg a `Station` és `WeatherReport` típusokat úgy, hogy `tempC: Float` expliciten nullable legyen.",
      "en": "Design `Station` and `WeatherReport` with nullable `tempC: Float` so offline sensors stay `null`, never `0`.",
      "zh": "设计 `Station` 与 `WeatherReport`，令 `tempC: Float` 显式可空，绝不用 `0` 替代离线。"
    },
    "agenticNote": {
      "hu": "A `status: ReportStatus!` enum + `warmest: Station` (nullable!) teszi a teljes kimaradást típusbiztossá.",
      "en": "`status: ReportStatus!` paired with nullable `warmest: Station` makes total outages type-safe.",
      "zh": "`status: ReportStatus!` 搭配可空 `warmest: Station` 让全站离线完全类型安全。"
    },
    "code": "enum ReportStatus { OK OUTAGE }\ntype Station {\n  name: String!\n  tempC: Float\n}\ntype WeatherReport {\n  status: ReportStatus!\n  onlineCount: Int!\n  warmest: Station\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "tempC",
            "v": "Float (null = offline)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`tempC: Float` nélkülözi a `!`-t: `null` = offline, `0.0` = fagypont.",
          "en": "`tempC: Float` has no `!`: `null` = offline, `0.0` = freezing.",
          "zh": "`tempC: Float` 无 `!`：`null` 表示离线，`0.0` 表示冰点。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "warmest",
            "v": "Station (nullable)"
          }
        ],
        "out": [
          "Weather SDL valid: OK & OUTAGE states explicitly typed"
        ],
        "explain": {
          "hu": "Teljes áramszünetnél `status: OUTAGE`, `onlineCount: 0`, `warmest: null`.",
          "en": "On total outage, `status: OUTAGE`, `onlineCount: 0`, `warmest: null`.",
          "zh": "全站离线时返回 `status: OUTAGE`、`onlineCount: 0`、`warmest: null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért NEM szabad `warmest: Station!` (non-null) típust írni a `WeatherReport`-ban?",
        "en": "Why must `warmest` in `WeatherReport` be nullable (`Station`, not `Station!`)?",
        "zh": "为什么 `WeatherReport` 中的 `warmest` 必须可空（`Station` 而非 `Station!`）？"
      },
      "opts": [
        {
          "hu": "Teljes áramszünetkor nincs online állomás — `Station!` esetén az egész riport hibával elszállna!",
          "en": "During a total outage there is no active station — `Station!` would null out the entire report!",
          "zh": "全站断电时不存在在线站点——标为 `Station!` 会导致整份报告冒泡报错！"
        },
        {
          "hu": "A GraphQL nem engedi a `!`-t objektumon",
          "en": "GraphQL forbids `!` on objects",
          "zh": "GraphQL 不允许对象加 `!`"
        },
        {
          "hu": "Lassabb lenne",
          "en": "It would be slower",
          "zh": "会更慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A domain-helyes nullability minden éles GraphQL séma alapja.",
        "en": "Domain-accurate nullability is the cornerstone of great GraphQL schema design.",
        "zh": "贴合领域语义的可空性是优秀 GraphQL 设计的基石。"
      }
    }
  },
  {
    "id": "weather-2-filter",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 2: Online szűrés (`tempC !== null`)",
      "en": "Weather 2: Online Filter (`tempC !== null`)",
      "zh": "气象站 2：在线筛选（`tempC !== null`）"
    },
    "summary": {
      "hu": "Soha ne írj `if (s.tempC)` truthy szűrést TypeScript resolverben, mert az kidobná a `0°C`-t!",
      "en": "Never write `if (s.tempC)` in a resolver — JavaScript treats `0` as falsy and would drop `0°C`!",
      "zh": "解析器中切勿写 `if (s.tempC)`，因为 JS 会把 `0` 当成假值误删 `0°C`！"
    },
    "agenticNote": {
      "hu": "Az explicit `s.tempC !== null && Number.isFinite(s.tempC)` megóvja a téli fagy-méréseket.",
      "en": "Explicit `s.tempC !== null && Number.isFinite(s.tempC)` preserves exact `0°C` readings.",
      "zh": "显式 `s.tempC !== null && Number.isFinite(s.tempC)` 精确守护 `0°C` 冰点读数。"
    },
    "code": "const online = stations.filter(\n  (s) => s.tempC !== null && Number.isFinite(s.tempC)\n);\n// [{name:\"Hill\",tempC:0}, {name:\"Park\",tempC:-4}, {name:\"Lake\",tempC:null}]\n// => online = [Hill (0), Park (-4)]",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "guard",
            "v": "!== null && isFinite"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Megtartja a `0`-t és negatív számokat, kiszűri a `null`-t és `NaN`-t.",
          "en": "Keeps `0` and negatives while rejecting `null` and `NaN`.",
          "zh": "保留 `0` 和负数，剔除 `null` 与 `NaN`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "online.length",
            "v": "2"
          }
        ],
        "out": [
          "online: Hill(0C), Park(-4C) — Lake(null) excluded"
        ],
        "explain": {
          "hu": "A `Hill (0°C)` sértetlenül megmarad a szűrés után!",
          "en": "`Hill (0°C)` survives filtering intact!",
          "zh": "`Hill (0°C)` 在筛选后完整保留！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a `stations.filter(s => Boolean(s.tempC))` sorral, ha `Hill` `0°C`-t mér?",
        "en": "What bug occurs with `stations.filter(s => Boolean(s.tempC))` when `Hill` reads `0°C`?",
        "zh": "当 `Hill` 测得 `0°C` 时，`stations.filter(s => Boolean(s.tempC))` 会出什么错？"
      },
      "opts": [
        {
          "hu": "`Boolean(0)` hamis (`false`), így hibásan offline-ként kidobja a `0°C`-os `Hill` állomást!",
          "en": "`Boolean(0)` is `false`, so it wrongly drops `Hill (0°C)` as if it were offline!",
          "zh": "`Boolean(0)` 为 `false`，会错误地把 `Hill (0°C)` 当成离线站点过滤掉！"
        },
        {
          "hu": "Átalakítja 100-ra",
          "en": "Converts it to 100",
          "zh": "会转成 100"
        },
        {
          "hu": "Semmi hiba nincs",
          "en": "No bug",
          "zh": "没有问题"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig explicit `!== null` (és `!== undefined`) ellenőrzést használj számokon!",
        "en": "Always use explicit `!== null` checks on numeric fields!",
        "zh": "对数值字段永远使用显式 `!== null` 判断！"
      }
    }
  },
  {
    "id": "weather-3-warmest",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 3: Legmelegebb aktív & döntetlen resolver",
      "en": "Weather 3: Warmest Active & Tie-Break Resolver",
      "zh": "气象站 3：最暖在线站点与平局解析"
    },
    "summary": {
      "hu": "Számítsd ki determinisztikusan a legmelegebb aktív állomást üres-halmaz védelemmel.",
      "en": "Compute the warmest active station deterministically without initializing max to 0.",
      "zh": "在不以 0 初始化最大值的前提下确定性计算最暖在线站点。"
    },
    "agenticNote": {
      "hu": "Az `online.reduce((a, b) => (b.tempC > a.tempC ? b : a))` fagyhullámban (`-7`, `-2`) is 100%-osan pontos.",
      "en": "`online.reduce((a, b) => (b.tempC > a.tempC ? b : a))` works cleanly even in `-7°C / -2°C` cold snaps.",
      "zh": "`online.reduce` 在 `-7°C / -2°C` 寒潮下同样 100% 准确。"
    },
    "code": "function warmestOf(stations) {\n  const online = stations.filter((s) => s.tempC !== null);\n  if (online.length === 0) return null;\n  return online.reduce((best, cur) => (cur.tempC > best.tempC ? cur : best));\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "empty_guard",
            "v": "return null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha 0 online állomás van, azonnal `null`-t ad vissza (`reduce` hiba nélkül).",
          "en": "Empty active list immediately returns `null` without throwing.",
          "zh": "空在线列表直接返回 `null`，避免 `reduce` 抛错。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "tie",
            "v": "strict > keeps first"
          }
        ],
        "out": [
          "warmestOf([-7, -2, null]) -> Park (-2C)"
        ],
        "explain": {
          "hu": "Szigorú `>` esetén döntetlennél az első állomás marad determinisztikusan.",
          "en": "Strict `>` breaks ties deterministically by preserving the first winner.",
          "zh": "严格 `>` 在平局时确定性保留首个胜出站点。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos az `if (online.length === 0) return null;` az `online.reduce(...)` előtt?",
        "en": "Why is `if (online.length === 0) return null;` essential before `online.reduce(...)`?",
        "zh": "为什么在 `online.reduce(...)` 之前必须写 `if (online.length === 0) return null;`？"
      },
      "opts": [
        {
          "hu": "Kezdőérték nélküli `reduce` üres tömbön `TypeError` kivételt dob",
          "en": "`Array.prototype.reduce` with no initial value throws `TypeError` on an empty array",
          "zh": "无初始值的 `reduce` 在空数组上会直接抛出 `TypeError`"
        },
        {
          "hu": "Csak esztétika",
          "en": "Purely cosmetic",
          "zh": "仅为了美观"
        },
        {
          "hu": "Mert a `reduce` 0-t adna",
          "en": "Because `reduce` returns 0",
          "zh": "因为 `reduce` 会返回 0"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A tiszta `null` visszatérés tökéletesen illeszkedik a GraphQL `warmest: Station` típushoz.",
        "en": "Clean `null` aligns directly with GraphQL nullable `warmest: Station`.",
        "zh": "干净返回 `null` 与 GraphQL 可空类型 `warmest: Station` 完美契合。"
      }
    }
  },
  {
    "id": "weather-4-dataloader",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 4: DataLoader kötegelt szenzor-olvasás",
      "en": "Weather 4: DataLoader Batched Sensor Reads",
      "zh": "气象站 4：DataLoader 批量读取传感器"
    },
    "summary": {
      "hu": "Töltsd be több állomás legfrissebb mérését 1 kötegelt lekérdezésben N+1 nélkül.",
      "en": "Batch latest temperature lookups across all stations in 1 query with zero N+1 overhead.",
      "zh": "用单次批量查询加载所有站点最新读数，彻底消除 N+1。"
    },
    "agenticNote": {
      "hu": "A `byId.get(id) ?? null` biztosítja, hogy a még nem jelentkezett szenzor `null`-ként jelenjen meg.",
      "en": "`byId.get(id) ?? null` guarantees silent sensors surface explicitly as `null`.",
      "zh": "`byId.get(id) ?? null` 保证未上报传感器显式呈现为 `null`。"
    },
    "code": "const tempLoader = new DataLoader(async (stationIds) => {\n  const readings = await sensorStore.latestBatch(stationIds);\n  const map = new Map(readings.map((r) => [r.stationId, r.tempC]));\n  return stationIds.map((id) => (map.has(id) ? map.get(id) : null));\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "map",
            "v": "hill->0, park->-4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `map.has(id)` megőrzi a `0` értéket, szemben a `map.get(id) || null` hibával!",
          "en": "`map.has(id)` preserves `0`, unlike the buggy `map.get(id) || null`!",
          "zh": "`map.has(id)` 精确保留 `0`，避免 `map.get(id) || null` 把 0 吞掉！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "batch",
            "v": "[0, -4, null]"
          }
        ],
        "out": [
          "DataLoader batch: [0, -4, null] (1 query total)"
        ],
        "explain": {
          "hu": "3 állomás egyetlen hívással, pontos `0` vs `null` különbségtétellel.",
          "en": "All 3 stations resolved in 1 query with exact `0` vs `null` fidelity.",
          "zh": "单次查询解析全部 3 座站点，精确区分 `0` 与 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért hibás a `map.get(id) || null`, ha `map.get(\"hill\") === 0`?",
        "en": "Why is `map.get(id) || null` a bug when `map.get(\"hill\") === 0`?",
        "zh": "当 `map.get(\"hill\") === 0` 时，写 `map.get(id) || null` 为何出错？"
      },
      "opts": [
        {
          "hu": "A `||` operátor a `0`-t falsy-nak veszi és lecseréli `null`-ra — használj `?? null`-t!",
          "en": "`||` treats `0` as falsy and turns it into `null` — use nullish coalescing `?? null`!",
          "zh": "`||` 会把 `0` 视作假值并替换成 `null`——必须改用空值合并 `?? null`！"
        },
        {
          "hu": "Szintaktikai hiba",
          "en": "Syntax error",
          "zh": "语法错误"
        },
        {
          "hu": "Végtelen ciklus",
          "en": "Infinite loop",
          "zh": "死循环"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `??` (nullish coalescing) csak `null` és `undefined` esetén lép működésbe, `0`-nál sosem!",
        "en": "Nullish coalescing (`??`) triggers ONLY on `null`/`undefined`, never on `0`!",
        "zh": "空值合并 `??` 仅在 `null`/`undefined` 时生效，绝不误伤 `0`！"
      }
    }
  },
  {
    "id": "weather-5-outage-union",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 5: Teljes kimaradás & Union válasz",
      "en": "Weather 5: Total Outage & Union Response",
      "zh": "气象站 5：全站离线与 Union 响应"
    },
    "summary": {
      "hu": "Adj vissza egyértelmű `OUTAGE` státuszt és `warmest: null`-t teljes szenzor-kimaradásnál.",
      "en": "Return explicit `status: OUTAGE` and `warmest: null` when every sensor is offline.",
      "zh": "全部传感器离线时显式返回 `status: OUTAGE` 与 `warmest: null`。"
    },
    "agenticNote": {
      "hu": "A kliensek és ágensek nem dobott kivételként, hanem típusozott üzleti állapotként kezelik az áramszünetet.",
      "en": "Clients and agents handle total outages as typed domain data rather than unhandled exceptions.",
      "zh": "客户端与智能体将全站离线作为强类型领域状态而非未捕获异常来处理。"
    },
    "code": "query OutageCheck {\n  weatherReport {\n    status\n    onlineCount\n    warmest { name tempC }\n  }\n}\n# => { \"status\": \"OUTAGE\", \"onlineCount\": 0, \"warmest\": null }",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "status",
            "v": "OUTAGE"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Explicit enum állapot a teljes kimaradás jelzésére.",
          "en": "Explicit enum signals outage unambiguously.",
          "zh": "通过显式枚举无歧义表达全站离线。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "warmest",
            "v": "null"
          }
        ],
        "out": [
          "{\"data\":{\"weatherReport\":{\"status\":\"OUTAGE\",\"onlineCount\":0,\"warmest\":null}}}"
        ],
        "explain": {
          "hu": "Nulla hiba a `errors` tömbben — tiszta, kiszámítható válasz.",
          "en": "Zero `errors` noise — clean, predictable typed response.",
          "zh": "零异常噪音，返回洁净可预测的强类型结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza `warmest` mező teljes áramszünet esetén?",
        "en": "What should `warmest` resolve to during a total sensor outage?",
        "zh": "全站离线时 `warmest` 应返回什么？"
      },
      "opts": [
        {
          "hu": "`null` (míg `status` értéke `OUTAGE` és `onlineCount` értéke `0`)",
          "en": "`null` (with `status: OUTAGE` and `onlineCount: 0`)",
          "zh": "`null`（同时 `status` 为 `OUTAGE`、`onlineCount` 为 `0`）"
        },
        {
          "hu": "`{ name: \"Lake\", tempC: 0 }`",
          "en": "`{ name: \"Lake\", tempC: 0 }`",
          "zh": "`{ name: \"Lake\", tempC: 0 }`"
        },
        {
          "hu": "HTTP 500 crash",
          "en": "HTTP 500 crash",
          "zh": "HTTP 500 崩溃"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a dashboard és a riasztási ágens pontosan látja a különbséget a 0°C és a kimaradás között.",
        "en": "Dashboards and alerting agents cleanly separate 0°C from total outage.",
        "zh": "看板与告警智能体可清晰区分 0°C 与全站中断。"
      }
    }
  },
  {
    "id": "weather-6-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 6: Teljes GraphQL Weather Report API (Capstone)",
      "en": "Weather 6: Build the GraphQL Weather Report API (Capstone)",
      "zh": "气象站 6：构建完整 GraphQL 气象报告 API（综合实战）"
    },
    "summary": {
      "hu": "Állítsd össze a teljes `schema.graphql` + `weatherReport` resolvert, amely pontosan kezeli a `null` vs `0°C`, fagyhullám és teljes kimaradás eseteit.",
      "en": "Assemble the full `schema.graphql` + `weatherReport` resolver handling `null` vs `0°C`, cold snaps, and total outages.",
      "zh": "整合完整 `schema.graphql` 与 `weatherReport` 解析器，精确处理 `null` 对比 `0°C`、寒潮与全站离线。"
    },
    "agenticNote": {
      "hu": "Minden módosítást `npx graphql-inspector validate && npm test` kapu hitelesít.",
      "en": "Verified end-to-end by `npx graphql-inspector validate && npm test`.",
      "zh": "由 `npx graphql-inspector validate && npm test` 端到端门禁校验。"
    },
    "code": "type WeatherReport {\n  status: ReportStatus!\n  onlineCount: Int!\n  stations: [Station!]!\n  warmest: Station\n}\n# Resolver: online = stations.filter(s => s.tempC !== null)\n# Cold snap (-7, -2, null) -> status: OK, warmest: Park (-2.0)\n# Zero test (0, -4, null)  -> status: OK, warmest: Hill (0.0)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "schema",
            "v": "WeatherReport"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Erősen típusozott kimeneti szerződés `stations: [Station!]!` és nullable `warmest: Station` mezővel.",
          "en": "Strongly typed contract with `[Station!]!` and nullable `warmest: Station`.",
          "zh": "强类型响应契约：`[Station!]!` 搭配可空 `warmest: Station`。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "cold_snap",
            "v": "Park (-2.0)"
          }
        ],
        "out": [
          "cold_snap => { status: 'OK', onlineCount: 2, warmest: { name: 'Park', tempC: -2 } }"
        ],
        "explain": {
          "hu": "Fagyhullámban a `Lake (null)` kimarad, `Park (-2°C)` nyer.",
          "en": "Cold snap excludes `Lake (null)`, selecting `Park (-2°C)`.",
          "zh": "寒潮排除 `Lake (null)`，选出 `Park (-2°C)`。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "zero_test",
            "v": "Hill (0.0)"
          }
        ],
        "out": [
          "cold_snap => Park (-2C)",
          "zero_test => { status: 'OK', onlineCount: 2, warmest: { name: 'Hill', tempC: 0 } }"
        ],
        "explain": {
          "hu": "`0°C` valódi mérésként győz `-4°C` felett, `null` pedig offline marad!",
          "en": "`0°C` wins cleanly over `-4°C` while `null` stays offline!",
          "zh": "`0°C` 完胜 `-4°C`，同时 `null` 准确维持离线！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 3 tesztesetnek kell mindenképp átmennie a Weather GraphQL API-n?",
        "en": "Which 3 edge cases MUST pass on the Weather GraphQL API?",
        "zh": "气象 GraphQL API 必须通过哪 3 个边界测试？"
      },
      "opts": [
        {
          "hu": "Fagyhullám (`-7, -2, null` -> `Park`), nulla vs offline (`0, -4, null` -> `Hill`), teljes kimaradás (`null, null, null` -> `OUTAGE` + `null`)",
          "en": "Cold snap (`-7, -2, null` -> `Park`), zero vs offline (`0, -4, null` -> `Hill`), and total outage (`OUTAGE` + `warmest: null`)",
          "zh": "寒潮（`-7, -2, null` -> `Park`）、零度对比离线（`0, -4, null` -> `Hill`）以及全站离线（`OUTAGE` + `warmest: null`）"
        },
        {
          "hu": "Csak pozitív számok",
          "en": "Positive numbers only",
          "zh": "仅正数"
        },
        {
          "hu": "Csak 1 állomás",
          "en": "Single station only",
          "zh": "仅单站点"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "E három teszt egyszerre igazolja a `!== null`, a nem-0 maximum-kezelés és az üres-halmaz szerződést.",
        "en": "These three tests jointly verify `!== null`, negative maxima, and empty-set handling.",
        "zh": "这三个用例共同验证了非空筛选、零下求最大与空集兜底契约。"
      }
    }
  },
  {
    "id": "agent-react-graphql",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct GraphQL Introspekciós & Lekérdező Ágens",
      "en": "ReAct GraphQL Introspection & Query Agent",
      "zh": "ReAct GraphQL 自省与查询智能体"
    },
    "summary": {
      "hu": "Építs korlátozott lépésszámú ReAct ciklust, amely a sémából tervez, AST-validál, majd csak olvasó `Query`-t futtat.",
      "en": "Build a bounded ReAct loop that plans from SDL, AST-validates, and runs read-only `Query` operations.",
      "zh": "构建有步数上限的 ReAct 循环：读取 SDL 规划、AST 校验后仅执行只读 `Query`。"
    },
    "agenticNote": {
      "hu": "A `doc.definitions[0].operation === 'query'` kapu 100%-osan kizárja a véletlen mutációkat!",
      "en": "Checking `operation === 'query'` on the parsed AST blocks accidental mutations 100%!",
      "zh": "在解析后的 AST 上校验 `operation === 'query'`，100% 阻断误触发变更！"
    },
    "code": "const doc = parse(agentQuery);\nconst op = doc.definitions[0];\nif (op.kind !== \"OperationDefinition\" || op.operation !== \"query\") {\n  throw new Error(\"Only read-only queries allowed for ReAct agent\");\n}\nconst errs = validate(schema, doc);",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "guard",
            "v": "query only (no mutation)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "AST szinten tiltjuk a `mutation` műveleteket olvasó ágenseknek.",
          "en": "Rejects `mutation` operations at the AST level for read-only agents.",
          "zh": "在 AST 层直接拒绝只读智能体执行 `mutation`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "validate",
            "v": "0 errors"
          }
        ],
        "out": [
          "ReAct step 1/5: query validated & executed (12ms)"
        ],
        "explain": {
          "hu": "Ha a `validate()` hibát talál, a pontos hibaüzenet visszakerül a következő ReAct lépésbe.",
          "en": "If `validate()` returns errors, exact field diagnostics feed the next ReAct step.",
          "zh": "若 `validate()` 报错，精确字段诊断自动回传至下一轮 ReAct。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan tilthatod le biztosan a `mutation` futtatást egy olvasó GraphQL ágensnél?",
        "en": "How do you reliably block `mutation` execution for a read-only GraphQL agent?",
        "zh": "如何可靠禁止只读 GraphQL 智能体执行 `mutation`？"
      },
      "opts": [
        {
          "hu": "Ellenőrizd a parse-olt AST `OperationDefinition.operation === 'query'` mezőjét (és RBAC-ot a szerveren)",
          "en": "Inspect parsed AST `OperationDefinition.operation === 'query'` plus server-side RBAC",
          "zh": "检查 AST 中 `OperationDefinition.operation === 'query'` 并配合服务端 RBAC"
        },
        {
          "hu": "Keress regex-szel a `mutation` szóra",
          "en": "Regex search for `mutation`",
          "zh": "用正则搜 `mutation`"
        },
        {
          "hu": "Reménykedj, hogy az LLM nem ír mutációt",
          "en": "Hope the LLM obeys",
          "zh": "寄希望于 LLM 自觉"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A regex könnyen kijátszható megjegyzésekkel vagy sztringekkel; az AST pontos és megkerülhetetlen.",
        "en": "Regex is easily bypassed; AST inspection plus RBAC is airtight.",
        "zh": "正则易被绕过，AST 检查加服务端 RBAC 才无懈可击。"
      }
    }
  },
  {
    "id": "agent-mcp-graphql",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "GraphQL-to-MCP Tool Bridge (`resolvers/mcpBridge.ts`)",
      "en": "GraphQL-to-MCP Tool Bridge (`resolvers/mcpBridge.ts`)",
      "zh": "GraphQL 到 MCP 工具桥接（`resolvers/mcpBridge.ts`）"
    },
    "summary": {
      "hu": "Tegyél közzé előre jóváhagyott GraphQL műveleteket típusozott MCP eszközként JSON Schema bemenettel.",
      "en": "Expose pre-approved persisted GraphQL operations as typed MCP tools with strict JSON Schema inputs.",
      "zh": "将预批准的持久化 GraphQL 操作封装为带严格 JSON Schema 入参的 MCP 工具。"
    },
    "agenticNote": {
      "hu": "Ahelyett, hogy nyers GraphQL szöveget generáltatnál az ágenssel, biztonságos, verziózott MCP műveleteket adsz neki!",
      "en": "Instead of raw ad-hoc GraphQL strings, agents invoke curated, typed MCP operations!",
      "zh": "不必让智能体手写任意查询，而是调用受控、强类型的持久化 MCP 工具！"
    },
    "code": "export async function handleMcpTool(name: string, args: unknown, ctx: Ctx) {\n  if (name === \"get_weather_report\") {\n    return graphql({ schema, source: WEATHER_REPORT_DOC, variableValues: args as any, contextValue: ctx });\n  }\n  throw new Error(`Unknown MCP tool: ${name}`);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "allowlist",
            "v": "get_weather_report"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak regisztrált, előre validált `WEATHER_REPORT_DOC` művelet futhat.",
          "en": "Dispatches only curated, pre-validated `WEATHER_REPORT_DOC` operations.",
          "zh": "仅分发经审核预校验的持久化操作文档。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "mcp",
            "v": "JSON-RPC result"
          }
        ],
        "out": [
          "MCP tools/call get_weather_report -> { status: 'OK', warmest: { name: 'Park', tempC: -2 } }"
        ],
        "explain": {
          "hu": "A GraphQL séma, DataLoader és `@redact` védelem automatikusan érvényesül az MCP híváson is!",
          "en": "MCP calls inherit full GraphQL validation, DataLoader batching, and `@redact` security!",
          "zh": "MCP 调用自动继承 GraphQL 校验、DataLoader 批处理与 `@redact` 脱敏防线！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb előre regisztrált GraphQL dokumentumokat MCP eszközként kiadni, mint tetszőleges nyers query végpontot?",
        "en": "Why is exposing curated persisted GraphQL operations via MCP safer than an open ad-hoc query tool?",
        "zh": "为什么通过 MCP 暴露预注册 GraphQL 操作比开放任意自由查询更安全？"
      },
      "opts": [
        {
          "hu": "Fix, előre auditált mezők, nulla komplexitás-robbanás és szigorú JSON Schema bemenet-validáció",
          "en": "Fixed audited field selections, zero complexity spikes, and strict JSON Schema input validation",
          "zh": "字段集合经预先审计、无复杂度爆炸风险且入参经严格 JSON Schema 校验"
        },
        {
          "hu": "Nem igényel szervert",
          "en": "Needs no server",
          "zh": "不需要服务器"
        },
        {
          "hu": "Több hibát enged át",
          "en": "Allows more errors",
          "zh": "允许更多错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Trusted Documents + MCP = vállalati szintű ágens API biztonság.",
        "en": "Trusted Documents + MCP delivers enterprise-grade agent API safety.",
        "zh": "可信文档结合 MCP 铸就企业级智能体 API 安全。"
      }
    }
  },
  {
    "id": "agent-multi-federation",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Több-ágens Federated Subgraph Költségkeretek",
      "en": "Multi-Agent Federated Subgraph Budgets",
      "zh": "多智能体联邦子图配额与编排"
    },
    "summary": {
      "hu": "Ossz ki subgraph-szintű költség- és időkorlátokat párhuzamos elemző ágenseknek a Router rétegben.",
      "en": "Enforce per-agent cost budgets and subgraph timeouts at the Federation Router layer.",
      "zh": "在联邦路由层为并发分析智能体分配子图级成本预算与超时上限。"
    },
    "agenticNote": {
      "hu": "Ha a `billing` subgraph lassul, a Weather elemző ágens részleges adatot kap és nem akad el.",
      "en": "If one subgraph slows down, isolated timeouts let other agent queries complete with partial data.",
      "zh": "单个子图抖动时，隔离超时确保其他智能体查询以部分数据平稳完成。"
    },
    "code": "# router-budgets.yaml\nagents:\n  weather-analyst: { maxCostPerMin: 500, allowedSubgraphs: [sensors] }\n  ops-auditor:     { maxCostPerMin: 1200, allowedSubgraphs: [sensors, alerts] }",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "weather-analyst",
            "v": "sensors only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden ágens csak a feladatához szükséges subgraphokat érheti el.",
          "en": "Scopes each agent strictly to the subgraphs needed for its role.",
          "zh": "按角色将每个智能体严格限定在必要子图范围内。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "budget",
            "v": "1200 pts/min"
          }
        ],
        "out": [
          "Router enforced per-agent subgraph ACL & cost cap"
        ],
        "explain": {
          "hu": "A központi Router egységesen méri és korlátozza az összes ágens terhelését.",
          "en": "Central Router enforces budgets uniformly across every agent fleet.",
          "zh": "中央路由器统一计量并约束所有智能体负载。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hol a leghatékonyabb érvényesíteni a több-ágens költség- és subgraph-hozzáférési kereteket?",
        "en": "Where is the cleanest place to enforce multi-agent cost and subgraph access caps?",
        "zh": "在哪个层级统一实施多智能体成本与子图访问限制最高效？"
      },
      "opts": [
        {
          "hu": "A központi Federation Router / API Gateway rétegben",
          "en": "At the central Federation Router / API Gateway layer",
          "zh": "在中央联邦路由器 / API 网关层"
        },
        {
          "hu": "A böngésző `localStorage`-ben",
          "en": "In browser `localStorage`",
          "zh": "在浏览器 `localStorage`"
        },
        {
          "hu": "A README.md fájlban",
          "en": "In README.md",
          "zh": "在 README.md 中"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egyetlen kontrollpont megakadályozza a szabály-széttöredezést a subgraphok között.",
        "en": "One central enforcement point prevents policy drift across subgraphs.",
        "zh": "单一控制平面彻底避免各子图策略漂移。"
      }
    }
  },
  {
    "id": "agent-self-heal-schema",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Schema-Inspector-in-the-Loop Önjavító Hurok",
      "en": "Schema-Inspector-in-the-Loop Self-Healing",
      "zh": "Schema-Inspector 驱动的自愈闭环"
    },
    "summary": {
      "hu": "Csatold vissza a `graphql-inspector validate`, `diff` és unit tesztek kimenetét az ágens javító hurokjába.",
      "en": "Feed `graphql-inspector validate`, breaking-diff, and contract test failures into a bounded self-healing loop.",
      "zh": "将 `graphql-inspector validate`、破坏性比对与契约测试报错回传至有界自愈循环。"
    },
    "agenticNote": {
      "hu": "Az ágens azonnal észreveszi, ha egy séma-módosítás eltörne egy meglévő kliens-műveletet, és önállóan kijavítja.",
      "en": "Agents immediately spot broken client operations and repair schema or query patches before PR.",
      "zh": "智能体在提 PR 前即可发现破坏存量查询的变更并自动修正。"
    },
    "code": "npx graphql-inspector diff git:main:schema.graphql schema.graphql \\\n  && npx graphql-inspector validate \"ops/*.graphql\" schema.graphql \\\n  && npm test",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "gate1",
            "v": "0 breaking diffs"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Megállítja a nem kompatibilis séma-töréseket.",
          "en": "Blocks accidental breaking schema edits.",
          "zh": "阻断意外破坏性 Schema 修改。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gate2+3",
            "v": "ops + tests PASS"
          }
        ],
        "out": [
          "Self-healing gate GREEN: schema safe, 14 ops valid, 22 tests passed"
        ],
        "explain": {
          "hu": "Háromrétegű determinisztikus verifikáció minden ágens-patch után.",
          "en": "Three-layer deterministic verification after every agent patch.",
          "zh": "每次智能体补丁后的三层确定性校验。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kiváló visszacsatolási jel a `graphql-inspector validate` egy önjavító kódoló ágensnek?",
        "en": "Why is `graphql-inspector validate` an ideal feedback oracle for a self-healing coding agent?",
        "zh": "为什么 `graphql-inspector validate` 是自愈编程智能体的理想验证信号？"
      },
      "opts": [
        {
          "hu": "Pontos fájlt, sort és típus-eltérést ad vissza minden érintett kliens-query-ről másodpercek alatt",
          "en": "Reports exact file, line, and type mismatch for every impacted query in seconds",
          "zh": "秒级返回每条受影响查询的精确文件、行号与类型偏差"
        },
        {
          "hu": "Nem ad hibaüzenetet",
          "en": "Prints no errors",
          "zh": "不输出错误"
        },
        {
          "hu": "Átírja a CSS-t",
          "en": "Rewrites CSS",
          "zh": "重写 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Pontos diagnosztika = gyors, 1–2 körös konvergencia.",
        "en": "Exact diagnostics yield fast 1–2 turn convergence.",
        "zh": "精准诊断带来 1–2 轮极速收敛。"
      }
    }
  },
  {
    "id": "agent-rag-schema",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Szemantikus Séma-RAG & Telemetria Nagy Supergraphhoz",
      "en": "[PRO] Semantic Schema RAG & Telemetry for Large Supergraphs",
      "zh": "[PRO] 大型超级图的语义 Schema RAG 与遥测"
    },
    "summary": {
      "hu": "500+ típusú vállalati supergraphnál indexeld a típusokat vektorosan, és csak a top-K releváns SDL szeletet add az ágensnek!",
      "en": "For 500+ type enterprise supergraphs, vector-index SDL types and retrieve only the top-K relevant subgraph slice!",
      "zh": "面对 500+ 类型企业超级图，对 SDL 向量索引并仅向智能体注入 Top-K 相关子图切片！"
    },
    "agenticNote": {
      "hu": "95%-kal csökkenti a prompt token-költséget és drasztikusan mérsékli a mező-hallucinációt.",
      "en": "Cuts prompt tokens by 95% while sharply improving query generation accuracy.",
      "zh": "削减 95% 提示词 Token，同时大幅降低字段幻觉率。"
    },
    "code": "// Retrieve top-5 SDL types matching \"coldest outdoor station\"\nconst slice = await schemaRag.retrieve(\"warmest station tempC\", { topK: 5 });\n// Injected SDL: Station, WeatherReport, ReportStatus (110 tokens vs 42,000!)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "rag",
            "v": "topK=5 + transitive deps"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A RAG automatikusan bevonja a hivatkozott enum és objektum-függőségeket is, hogy a szelet önállóan érvényes maradjon.",
          "en": "Retrieval pulls transitive enum/object dependencies so the SDL slice stays valid.",
          "zh": "检索自动补齐传递依赖的枚举与对象类型，保证切片自洽。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "savings",
            "v": "99.7% fewer tokens"
          }
        ],
        "out": [
          "Schema RAG: 110 tokens (vs 42,000 full supergraph), latency=9ms"
        ],
        "explain": {
          "hu": "A telemetria méri a RAG találati arányát és az AST-validációs sikerrátát.",
          "en": "Telemetry tracks RAG recall alongside downstream AST validation pass rate.",
          "zh": "遥测同步追踪 RAG 召回率与下游 AST 校验通过率。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a tranzitív típus-függőségek bevonása a Schema RAG szeletelésnél?",
        "en": "Why must Schema RAG include transitive type dependencies in the retrieved SDL slice?",
        "zh": "Schema RAG 切片时为何必须补齐传递依赖类型？"
      },
      "opts": [
        {
          "hu": "Ha `WeatherReport` hivatkozik `Station`-re és `ReportStatus`-ra, ezek nélkül az ágens nem ismeri a mezőiket",
          "en": "If `WeatherReport` references `Station` and `ReportStatus`, the agent needs their definitions to write valid selections",
          "zh": "若 `WeatherReport` 引用了 `Station` 与 `ReportStatus`，缺少它们定义智能体就无法写出合法子字段"
        },
        {
          "hu": "Hogy nagyobb legyen a számla",
          "en": "To increase token bills",
          "zh": "为了多花 Token"
        },
        {
          "hu": "Nem fontos",
          "en": "Not needed",
          "zh": "不重要"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Gráf-zárás (type closure) a vektoros találatok körül = 99%-os AST pontosság.",
        "en": "Graph closure around top-K vector hits boosts AST accuracy toward 99%.",
        "zh": "在 Top-K 向量命中外做类型图闭包，可将 AST 准确率推向 99%。"
      }
    }
  },
  {
    "id": "agent-zero-trust-sandbox",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust Mezőszintű Auth, `@redact` & Költség-Homokozó",
      "en": "[PRO] Zero-Trust Field Auth, `@redact` & Cost Sandbox",
      "zh": "[PRO] 零信任字段鉴权、`@redact` 与成本沙箱"
    },
    "summary": {
      "hu": "Kényszeríts ki Trusted Documents allowlistet, `@redact` PII-maszkolást, mélység/alias korlátot és 5s végrehajtási időkorlátot minden ágens-kérésre.",
      "en": "Combine Trusted Documents, `@redact` PII masking, depth/alias caps, and a 5s execution timeout for zero-trust agent APIs.",
      "zh": "融合可信文档白名单、`@redact` 隐私脱敏、深度/别名限额与 5 秒硬超时，构筑零信任智能体 API 沙箱。"
    },
    "agenticNote": {
      "hu": "Prompt-injekció esetén sem fér hozzá az ágens mutációkhoz, PII mezőkhöz vagy drága DoS lekérdezésekhez.",
      "en": "Even under prompt injection, agents cannot reach mutations, PII fields, or expensive DoS queries.",
      "zh": "即使遭遇提示词注入，智能体也无法触达变更接口、隐私字段或高危 DoS 查询。"
    },
    "code": "const agentGatewayPolicy = {\n  trustedDocumentsOnly: true,\n  allowMutations: false,\n  redactFieldsWithDirective: \"@redact\",\n  maxDepth: 5,\n  maxAliases: 10,\n  maxCost: 250,\n  timeoutMs: 5000\n};",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "docs",
            "v": "allowlist only"
          },
          {
            "k": "mutations",
            "v": "blocked"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak jóváhagyott olvasási műveletek futhatnak.",
          "en": "Only pre-approved read operations are permitted.",
          "zh": "仅放行预先审核的只读操作。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "PII",
            "v": "redacted"
          },
          {
            "k": "caps",
            "v": "cost<=250 / 5s"
          }
        ],
        "out": [
          "Zero-Trust GraphQL Sandbox active: 0 PII leaks, 0 over-budget queries"
        ],
        "explain": {
          "hu": "Teljes védelmi mátrix minden AI-API határon.",
          "en": "Complete defense-in-depth matrix at the AI-API boundary.",
          "zh": "在 AI 与 API 边界形成完整纵深防御矩阵。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 4 elem alkotja a Zero-Trust GraphQL ágens homokozót?",
        "en": "Which 4 layers form the Zero-Trust GraphQL agent sandbox?",
        "zh": "哪 4 道防线共同构成零信任 GraphQL 智能体沙箱？"
      },
      "opts": [
        {
          "hu": "Trusted Documents + olvasás-korlátozás/RBAC + `@redact` PII-maszkolás + költség/időkorlát",
          "en": "Trusted Documents + RBAC/read-only AST + `@redact` PII masking + cost/timeout caps",
          "zh": "可信文档 + RBAC/只读 AST + `@redact` 隐私脱敏 + 成本/超时上限"
        },
        {
          "hu": "Nyitott introspekció + korlátlan batching",
          "en": "Open introspection + unlimited batching",
          "zh": "开放自省 + 无限批量查询"
        },
        {
          "hu": "Nincs szükség védelemre belső hálózaton",
          "en": "No protection needed internally",
          "zh": "内网不需要保护"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zero-trust: belső hálózaton és ágens-hívásoknál is minden réteget ellenőrzünk.",
        "en": "Zero-trust verifies every boundary, even for internal agent calls.",
        "zh": "零信任原则要求即使是内部智能体调用也必须层层校验。"
      }
    }
  },
  {
    "id": "ext-edge-apq",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Edge CDN Persisted Caching & Invalidation",
      "en": "[PRO] Edge CDN Persisted Caching & Tag Purge",
      "zh": "[PRO] 边缘 CDN 持久化缓存与标签精准失效"
    },
    "summary": {
      "hu": "Szolgálj ki persisted GraphQL GET kéréseket 8 ms alatt a CDN széléről `Surrogate-Key` alapú azonnali érvénytelenítéssel.",
      "en": "Serve persisted GraphQL GET queries in 8ms from CDN edge nodes with instant `Surrogate-Key` invalidation.",
      "zh": "通过 CDN 边缘节点 8ms 响应持久化 GraphQL GET 查询，并用 `Surrogate-Key` 精准失效。"
    },
    "agenticNote": {
      "hu": "Amikor egy szenzor új értéket küld, csak a `station:hill` tag ürül a CDN-ből — a többi állomás cache-ben marad!",
      "en": "When Hill updates, purging tag `station:hill` invalidates only affected responses!",
      "zh": "当 Hill 站点更新时，仅精准清除 `station:hill` 缓存标签，其余站点继续命中！"
    },
    "code": "Cache-Control: public, s-maxage=60, stale-while-revalidate=30\nSurrogate-Key: station:hill station:park weather-report\n# On Hill sensor update -> POST /purge { tag: \"station:hill\" }",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "edge",
            "v": "s-maxage=60 + SWR"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`stale-while-revalidate=30` nulla késleltetéssel frissít a háttérben.",
          "en": "`stale-while-revalidate=30` refreshes in the background with zero user wait.",
          "zh": "`stale-while-revalidate=30` 后台静默刷新，用户零等待。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "purge",
            "v": "Surrogate-Key"
          }
        ],
        "out": [
          "CDN Edge HIT: 7.8ms (origin offload 96%)"
        ],
        "explain": {
          "hu": "96%-os origin tehermentesítés globális olvasási csúcsnál.",
          "en": "Achieves 96% origin offload during global traffic spikes.",
          "zh": "全球流量洪峰下实现 96% 回源卸载。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös a `Surrogate-Key` (cache tag) használata GraphQL CDN cache-nél?",
        "en": "Why use `Surrogate-Key` cache tags with GraphQL edge caching?",
        "zh": "在 GraphQL 边缘缓存中为何推荐使用 `Surrogate-Key` 缓存标签？"
      },
      "opts": [
        {
          "hu": "Egy adott entitás (`station:hill`) frissülésekor minden azt tartalmazó query választ célzottan ürít",
          "en": "Updating one entity (`station:hill`) precisely purges every cached query referencing it",
          "zh": "单个实体更新时可精准失效所有包含它的缓存查询响应"
        },
        {
          "hu": "Titkosítja a HTML-t",
          "en": "Encrypts HTML",
          "zh": "加密 HTML"
        },
        {
          "hu": "Kikapcsolja a cache-t",
          "en": "Disables caching",
          "zh": "关闭缓存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az entitás-alapú tag-ürítés megoldja a GraphQL CDN cache legnehezebb problémáját.",
        "en": "Entity-tagged purging solves the hardest challenge in GraphQL CDN caching.",
        "zh": "基于实体标签的精准失效解决了 GraphQL CDN 缓存的最大难题。"
      }
    }
  },
  {
    "id": "ext-graphql-grpc",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Federated GraphQL Router + gRPC / Protobuf Backend",
      "en": "[PRO] Federated GraphQL Router + gRPC Backend",
      "zh": "[PRO] 联邦 GraphQL 路由对接 gRPC / Protobuf 后端"
    },
    "summary": {
      "hu": "Köss össze kliensbarát GraphQL szupergráfot nagy teljesítményű belső gRPC mikroszolgáltatásokkal.",
      "en": "Bridge client-friendly GraphQL supergraphs to high-throughput internal gRPC microservices.",
      "zh": "用对客户端友好的 GraphQL 超级图桥接高性能内部 gRPC 微服务。"
    },
    "agenticNote": {
      "hu": "Kívülről rugalmas GraphQL + MCP, belülről bináris Protobuf/HTTP2 — mindkét világ legjobbja.",
      "en": "Flexible GraphQL + MCP on the outside, binary Protobuf/HTTP2 inside — best of both worlds.",
      "zh": "对外提供灵活 GraphQL 与 MCP，对内采用二进制 Protobuf/HTTP2，两全其美。"
    },
    "code": "# Protobuf <-> GraphQL bridge mapping:\n# proto: optional double temp_c = 3; // explicit presence -> null vs 0.0!\n# gql:   tempC: Float",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "proto3",
            "v": "optional double"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Proto3-ban `optional` nélkül a hiányzó szám 0.0 lenne — az `optional` megőrzi a `null` vs `0.0` különbséget!",
          "en": "In proto3, `optional` is mandatory so unset doubles stay `null` instead of silently becoming `0.0`!",
          "zh": "Proto3 必须写 `optional` 才能区分缺失值与 `0.0`！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "bridge",
            "v": "0.8ms gRPC hop"
          }
        ],
        "out": [
          "gRPC WeatherService.GetReport -> GraphQL Station(tempC: null) in 0.8ms"
        ],
        "explain": {
          "hu": "A jelenlét-bit (`has_temp_c`) 1:1-ben átfordul GraphQL `null`-ra.",
          "en": "Protobuf presence bit (`has_temp_c`) maps 1:1 to GraphQL `null`.",
          "zh": "Protobuf 存在位 1:1 精准映射为 GraphQL `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező az `optional` kulcsszó proto3 `double temp_c` mezőn GraphQL bridge esetén?",
        "en": "Why is `optional` essential on proto3 `double temp_c` when bridging to GraphQL?",
        "zh": "桥接 GraphQL 时，proto3 的 `double temp_c` 为何必须加 `optional`？"
      },
      "opts": [
        {
          "hu": "Nélküle a proto3 nem különbözteti meg a hiányzó (`null`) és a `0.0` alapértelmezett értéket",
          "en": "Without `optional`, proto3 cannot distinguish an unset (`null`) reading from default `0.0`",
          "zh": "不加 `optional` 时 proto3 无法区分未赋值（`null`）与默认零值 `0.0`"
        },
        {
          "hu": "Különben nem fordul le",
          "en": "Otherwise fails to compile",
          "zh": "否则无法编译"
        },
        {
          "hu": "Kétszer nagyobb a csomag",
          "en": "Doubles packet size",
          "zh": "包体积翻倍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `null` vs `0` fegyelem a Protobuf-GraphQL határon is életmentő!",
        "en": "Explicit presence discipline protects `null` vs `0` across every wire protocol!",
        "zh": "跨协议边界同样必须严守 `null` 对比 `0` 的存在性纪律！"
      }
    }
  },
  {
    "id": "ext-capstone-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm API Governance & Breaking-Change Auditor",
      "en": "[PRO] Capstone: Autonomous API Governance & Breaking-Change Auditor",
      "zh": "[PRO] 综合毕业实战：自主 API 治理与破坏性变更审计器"
    },
    "summary": {
      "hu": "Futtass teljes körű API auditot: séma-diff, művelet-validáció, `@auth`/`@redact` lefedettség, komplexitás és 0°C vs null szerződéstesztek.",
      "en": "Run complete API governance: breaking diff, operation checks, `@auth`/`@redact` coverage, cost bounds, and `0°C` vs `null` tests.",
      "zh": "一站式执行 API 治理审计：破坏性比对、查询校验、`@auth`/`@redact` 覆盖、成本上限与 `0°C` 对比 `null` 测试。"
    },
    "agenticNote": {
      "hu": "Blokkol minden veszélyes PR-t és automatikus expand-and-contract migrációs javaslatot ír hozzá.",
      "en": "Blocks unsafe PRs and generates automated expand-and-contract migration guidance.",
      "zh": "拦截高危 PR 并自动生成扩展-收缩平滑迁移方案。"
    },
    "code": "# Autonomous API Auditor Pipeline\nnpx graphql-inspector diff git:main:schema.graphql schema.graphql\nnpx graphql-inspector validate \"ops/*.graphql\" schema.graphql\nnpm test -- --grep \"weather|auth|complexity\"\necho '{\"breaking\":0,\"ops_valid\":true,\"auth_checked\":true,\"verdict\":\"PASS\"}'",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "step1",
            "v": "0 breaking changes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Garantálja a visszafelé kompatibilitást minden élő klienssel.",
          "en": "Guarantees backward compatibility for all live clients.",
          "zh": "确保对所有存量客户端向后兼容。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "step2",
            "v": "weather + auth + cost"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ellenőrzi a biztonsági direktívákat, komplexitási korlátokat és a Weather `null` vs `0` teszteket.",
          "en": "Verifies security directives, cost caps, and Weather `null` vs `0` invariants.",
          "zh": "校验安全指令、成本上限与气象 `null` 对比 `0` 不变量。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "verdict",
            "v": "PASS"
          }
        ],
        "out": [
          "{\"breaking\":0,\"ops_valid\":true,\"auth_checked\":true,\"verdict\":\"PASS\"}"
        ],
        "explain": {
          "hu": "Gépileg ellenőrizhető végső governance pecsét minden kiadáshoz.",
          "en": "Emits a machine-verifiable governance receipt for every release.",
          "zh": "为每次发布签发机器可验证的治理回执。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mely 3 területet auditálja egyszerre a GraphQL Capstone Auditor?",
        "en": "Which 3 pillars does the GraphQL Capstone Auditor verify together?",
        "zh": "GraphQL 毕业审计器同时校验哪三大支柱？"
      },
      "opts": [
        {
          "hu": "Visszafelé kompatibilitás (`diff`), kliens-műveletek (`validate`) és biztonsági/domain tesztek (`auth`/`complexity`/`null vs 0`)",
          "en": "Backward compatibility (`diff`), operation validity (`validate`), and security/domain tests (`auth`/`complexity`/`null vs 0`)",
          "zh": "向后兼容（`diff`）、客户端操作合法性（`validate`）与安全/领域测试（鉴权/复杂度/`null` 对比 `0`）"
        },
        {
          "hu": "Csak a CSS színeket",
          "en": "Only CSS colors",
          "zh": "仅 CSS 颜色"
        },
        {
          "hu": "Csak a fájlneveket",
          "en": "Only filenames",
          "zh": "仅文件名"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi a GraphQL API-t biztonságossá emberi csapatoknak és AI ágenseknek egyaránt.",
        "en": "Keeps your GraphQL platform resilient for both human teams and AI agents.",
        "zh": "让 GraphQL 平台同时对研发团队与 AI 智能体稳如磐石。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
