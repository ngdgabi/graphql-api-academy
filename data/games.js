window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "Hiba-buborékolás `!` mezőn",
        "en": "Non-Null Error Bubbling",
        "zh": "非空字段错误冒泡"
      },
      "prompt": {
        "hu": "Ha `tempC: Float!` (non-null) hibát dob `Station`-on, mi lesz `Query.station` értéke?",
        "en": "If non-null `tempC: Float!` throws inside `Station`, what does nullable `Query.station` resolve to?",
        "zh": "若 `Station` 内非空字段 `tempC: Float!` 报错，可空的 `Query.station` 会变成什么？"
      },
      "code": "type Station { id: ID!, tempC: Float! }\ntype Query { station(id: ID!): Station }",
      "options": [
        {
          "hu": "`station: null` (a hiba felfelé buborékol a nullable `station` mezőig!)",
          "en": "`station: null` (error bubbles up to the nearest nullable parent `station`!)",
          "zh": "`station: null`（错误向上冒泡至最近的可空父字段 `station`！）"
        },
        {
          "hu": "`{ id: \"hill\", tempC: 0 }`",
          "en": "`{ id: \"hill\", tempC: 0 }`",
          "zh": "`{ id: \"hill\", tempC: 0 }`"
        },
        {
          "hu": "`{ id: \"hill\", tempC: null }`",
          "en": "`{ id: \"hill\", tempC: null }`",
          "zh": "`{ id: \"hill\", tempC: null }`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Mivel `tempC` nem lehet `null`, a GraphQL a szülő `station`-t teszi `null`-lá.",
        "en": "Because `tempC` cannot be `null`, GraphQL nulls out `station`.",
        "zh": "因 `tempC` 不可空，GraphQL 只能清空父级 `station`。"
      }
    },
    {
      "title": {
        "hu": "JS `||` vs `??` `0°C`-nál",
        "en": "JS `||` vs `??` on `0°C`",
        "zh": "`0°C` 时的 `||` 对比 `??`"
      },
      "prompt": {
        "hu": "Mit ad vissza ez a két kifejezés `tempC = 0` esetén?",
        "en": "What do these two expressions evaluate to when `tempC = 0`?",
        "zh": "当 `tempC = 0` 时，这两个表达式分别返回什么？"
      },
      "code": "const tempC = 0;\nconst a = tempC || null;\nconst b = tempC ?? null;",
      "options": [
        {
          "hu": "`a = null`, `b = 0`",
          "en": "`a = null`, `b = 0`",
          "zh": "`a = null`，`b = 0`"
        },
        {
          "hu": "`a = 0`, `b = 0`",
          "en": "`a = 0`, `b = 0`",
          "zh": "`a = 0`，`b = 0`"
        },
        {
          "hu": "`a = null`, `b = null`",
          "en": "`a = null`, `b = null`",
          "zh": "`a = null`，`b = null`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `||` hibásan elveszíti a `0`-t; resolverekben mindig `??`-t használj!",
        "en": "`||` clobbers `0`; always use `??` in GraphQL resolvers!",
        "zh": "`||` 会误吞 `0`，解析器中务必使用 `??`！"
      }
    },
    {
      "title": {
        "hu": "`[Station!]!` üres válasz",
        "en": "`[Station!]!` Empty Array",
        "zh": "`[Station!]!` 空数组"
      },
      "prompt": {
        "hu": "Érvényes-e az `[]` üres tömb a `stations: [Station!]!` mezőre?",
        "en": "Is an empty array `[]` valid for `stations: [Station!]!`?",
        "zh": "空数组 `[]` 对 `stations: [Station!]!` 是否合法？"
      },
      "code": "type Query { stations: [Station!]! }",
      "options": [
        {
          "hu": "Igen — `[]` nem null és nem tartalmaz null elemet",
          "en": "Yes — `[]` is non-null and contains zero null elements",
          "zh": "合法——`[]` 非空且不含空元素"
        },
        {
          "hu": "Nem — legalább 1 elem kötelező",
          "en": "No — requires at least 1 item",
          "zh": "不合法——至少需要 1 个元素"
        },
        {
          "hu": "Csak mutációban érvényes",
          "en": "Valid only in mutations",
          "zh": "仅变更合法"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `!` nullability-t jelent, nem darabszámot.",
        "en": "`!` constrains nullability, not array length.",
        "zh": "`!` 约束可空性而非数组长度。"
      }
    },
    {
      "title": {
        "hu": "Cache-Control kombinálás",
        "en": "Combined Cache-Control",
        "zh": "组合 Cache-Control"
      },
      "prompt": {
        "hu": "Mi lesz a `Cache-Control`, ha egy query `PUBLIC (60s)` és `PRIVATE (0s)` mezőt is kér?",
        "en": "What `Cache-Control` wins when querying both `PUBLIC (60s)` and `PRIVATE (0s)` fields?",
        "zh": "同时查 `PUBLIC (60s)` 与 `PRIVATE (0s)` 字段时，响应头是什么？"
      },
      "code": "query { stations { name } myApiKey }",
      "options": [
        "private, max-age=0",
        "public, max-age=60",
        "public, max-age=0"
      ],
      "answer": 0,
      "explain": {
        "hu": "Mindig a legszigorúbb scope (`private`) és a legalacsonyabb `maxAge` (0) érvényesül.",
        "en": "Strictest scope (`private`) and lowest `maxAge` (0) always win.",
        "zh": "最严作用域（`private`）与最小 `maxAge`（0）始终生效。"
      }
    },
    {
      "title": {
        "hu": "DataLoader lekérdezésszám",
        "en": "DataLoader Query Count",
        "zh": "DataLoader 查询次数"
      },
      "prompt": {
        "hu": "100 állomás listázása + mindegyikhez legutóbbi mérés betöltése `DataLoader`-rel hány DB query?",
        "en": "Fetching 100 stations plus each station's latest reading with `DataLoader` runs how many DB queries?",
        "zh": "拉取 100 个站点及其各自最新读数，使用 `DataLoader` 共发几次数据库查询？"
      },
      "code": "query { stations { id latestReading { tempC } } }",
      "options": [
        "2",
        "101",
        "100"
      ],
      "answer": 0,
      "explain": {
        "hu": "1 query a 100 állomásra + 1 kötegelt `IN (...)` query a `DataLoader`-től = 2!",
        "en": "1 query for stations + 1 batched `IN (...)` query via DataLoader = 2!",
        "zh": "1 次查站点 + 1 次 DataLoader 批量 `IN (...)` = 2 次！"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "WeatherReport SDL séma",
        "en": "WeatherReport SDL Schema",
        "zh": "WeatherReport SDL Schema"
      },
      "hint": {
        "hu": "Előbb az enum, majd `Station` (nullable `tempC: Float`), végül `WeatherReport` (nullable `warmest`).",
        "en": "Enum first, then `Station` (nullable `tempC`), then `WeatherReport` (nullable `warmest`).",
        "zh": "先定义枚举，再定义 `Station`（可空 `tempC`），最后 `WeatherReport`。"
      },
      "correctLines": [
        "enum ReportStatus { OK OUTAGE }",
        "type Station { name: String!, tempC: Float }",
        "type WeatherReport {",
        "  status: ReportStatus!",
        "  warmest: Station",
        "}"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3,
        5
      ]
    },
    {
      "title": {
        "hu": "Helyes DataLoader batch függvény",
        "en": "Correct DataLoader Batch Fn",
        "zh": "正确的 DataLoader 批处理函数"
      },
      "hint": {
        "hu": "Query -> Map indexelés -> `ids.map(id => map.get(id) ?? null)` az eredeti sorrendben!",
        "en": "Query -> index into Map -> `ids.map(id => map.get(id) ?? null)` preserving order!",
        "zh": "批量查询 -> 建 Map 索引 -> 按原 `ids` 顺序返回 `?? null`！"
      },
      "correctLines": [
        "const loader = new DataLoader(async (ids) => {",
        "  const rows = await db.stationsByIds(ids);",
        "  const byId = new Map(rows.map((r) => [r.id, r]));",
        "  return ids.map((id) => byId.get(id) ?? null);",
        "});"
      ],
      "scrambledOrder": [
        0,
        2,
        1,
        4,
        3
      ]
    },
    {
      "title": {
        "hu": "Read-only ReAct AST kapu",
        "en": "Read-Only ReAct AST Gate",
        "zh": "只读 ReAct AST 门禁"
      },
      "hint": {
        "hu": "`parse` -> `operation !== 'query'` ellenőrzés -> `validate(schema, doc)`.",
        "en": "`parse` -> assert `operation === 'query'` -> `validate(schema, doc)`.",
        "zh": "先 `parse` -> 校验 `operation === 'query'` -> 再 `validate(schema, doc)`。"
      },
      "correctLines": [
        "const doc = parse(agentQuery);",
        "if (doc.definitions[0].operation !== 'query') throw new Error('Read-only');",
        "const errors = validate(schema, doc);",
        "if (errors.length > 0) throw errors[0];"
      ],
      "scrambledOrder": [
        2,
        0,
        3,
        1
      ]
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Schema Aréna #1: Breaking Change",
        "en": "Schema Arena #1: Breaking Change",
        "zh": "Schema 竞技场 #1：破坏性变更"
      },
      "scenario": {
        "hu": "Melyik PR-változtatás TÖRI EL a meglévő mobil klienseket?",
        "en": "Which PR change BREAKS existing mobile clients?",
        "zh": "哪项 PR 改动会破坏存量移动端客户端？"
      },
      "code": "# Main schema:\ntype Station { id: ID!, name: String!, tempC: Float }",
      "options": [
        {
          "hu": "`tempC: Float` átírása `tempC: Float!` (non-null) vagy mező átnevezése `celsius`-ra",
          "en": "Removing/renaming `tempC` directly without keeping it `@deprecated`",
          "zh": "未保留 `@deprecated` 就直接删除或重命名 `tempC`"
        },
        {
          "hu": "Új `humidity: Float` nullable mező hozzáadása",
          "en": "Adding a new nullable `humidity: Float` field",
          "zh": "新增可空字段 `humidity: Float`"
        },
        {
          "hu": "Leírás (`\"\"\"...\"\"\"`) hozzáadása a mezőhöz",
          "en": "Adding docstrings (`\"\"\"...\"\"\"`)",
          "zh": "添加文档注释"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Mindig Expand & Contract mintával nevezz át mezőt.",
        "en": "Always rename fields via Expand & Contract.",
        "zh": "重命名字段必须遵循扩展-收缩模式。"
      }
    },
    {
      "title": {
        "hu": "Schema Aréna #2: DataLoader sorrend-hiba",
        "en": "Schema Arena #2: DataLoader Order Bug",
        "zh": "Schema 竞技场 #2：DataLoader 顺序缺陷"
      },
      "scenario": {
        "hu": "Miért hibás közvetlenül `return await db.stationsByIds(ids)` visszaadása DataLoaderben?",
        "en": "Why is `return await db.stationsByIds(ids)` buggy inside a DataLoader batch function?",
        "zh": "在 DataLoader 批处理函数中直接 `return await db.stationsByIds(ids)` 有何缺陷？"
      },
      "code": "new DataLoader((ids) => db.stationsByIds(ids)) // BUG!",
      "options": [
        {
          "hu": "Az SQL `IN (...)` nem garantálja a bemeneti `ids` sorrendjét és a hiányzó elemeket sem tölti fel `null`-lal",
          "en": "SQL `IN (...)` does not preserve input `ids` order or include `null` placeholders for missing IDs",
          "zh": "SQL `IN (...)` 不保证按 `ids` 顺序返回，也不会为缺失 ID 补 `null`"
        },
        {
          "hu": "Túl gyors az SQL",
          "en": "SQL is too fast",
          "zh": "SQL 太快了"
        },
        {
          "hu": "Nem támogatja az async-et",
          "en": "Doesn't support async",
          "zh": "不支持 async"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Mindig `Map`-be rendezve, `ids.map(id => byId.get(id) ?? null)` módon térj vissza!",
        "en": "Always re-index via `Map` and return `ids.map(id => byId.get(id) ?? null)`!",
        "zh": "务必通过 `Map` 重排并返回 `ids.map(id => byId.get(id) ?? null)`！"
      }
    },
    {
      "title": {
        "hu": "Schema Aréna #3: Alias Brute Force",
        "en": "Schema Arena #3: Alias Brute Force",
        "zh": "Schema 竞技场 #3：别名暴力攻击"
      },
      "scenario": {
        "hu": "Hogyan véded meg a `login` mutációt a 200 aliasos 1-POST támadástól?",
        "en": "How do you defend `login` against 200 aliases packed in one HTTP POST?",
        "zh": "如何防御单次 HTTP POST 塞入 200 个别名的 `login` 暴力攻击？"
      },
      "code": "mutation { a1: login(...) a2: login(...) }",
      "options": [
        {
          "hu": "GraphQL Armor `maxAliases` korlát + költség-alapú rate limiting + Trusted Documents",
          "en": "GraphQL Armor `maxAliases` cap + cost-based rate limiting + Trusted Documents",
          "zh": "GraphQL Armor `maxAliases` 限制 + 成本限流 + 可信文档白名单"
        },
        {
          "hu": "Csak HTTPS bekapcsolása",
          "en": "Enable HTTPS only",
          "zh": "仅开启 HTTPS"
        },
        {
          "hu": "JSON formázás",
          "en": "Pretty-print JSON",
          "zh": "美化 JSON"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az alias-limit már a validációs fázisban eldobja a támadást.",
        "en": "Alias limits reject the attack before any resolver runs.",
        "zh": "别名限制在校验阶段即直接拦截攻击。"
      }
    },
    {
      "title": {
        "hu": "Schema Aréna #4: Proto3 `0.0` vs `null`",
        "en": "Schema Arena #4: Proto3 `0.0` vs `null`",
        "zh": "Schema 竞技场 #4：Proto3 零值陷阱"
      },
      "scenario": {
        "hu": "A gRPC backendről érkező offline szenzor `0.0`-nak látszik GraphQL-ben. Mi hiányzik a `.proto` fájlból?",
        "en": "Offline sensors from a gRPC backend show up as `0.0` in GraphQL. What is missing in `.proto`?",
        "zh": "来自 gRPC 后端的离线传感器在 GraphQL 中变成了 `0.0`，`.proto` 少了什么？"
      },
      "code": "message Station { double temp_c = 2; }",
      "options": [
        {
          "hu": "Az `optional double temp_c = 2;` explicit jelenlét-követés (field presence)",
          "en": "`optional double temp_c = 2;` for explicit field presence",
          "zh": "加上 `optional double temp_c = 2;` 开启显式存在性跟踪"
        },
        {
          "hu": "`int32` típusra csere",
          "en": "Switch to `int32`",
          "zh": "改成 `int32`"
        },
        {
          "hu": "Töröld a mezőt",
          "en": "Delete the field",
          "zh": "删除字段"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`optional` nélkül a proto3 alapértelmezett 0.0-t olvas minden üres mezőre.",
        "en": "Without `optional`, proto3 reads unset doubles as default `0.0`.",
        "zh": "没有 `optional` 时 proto3 将未设置浮点字段统一读作 `0.0`。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: 500 típusú Supergraph",
        "en": "Agent Router #1: 500-Type Supergraph",
        "zh": "智能体路由 #1：500 类型超级图"
      },
      "scenario": {
        "hu": "A vállalati supergraph 45 000 token hosszú, az ágens gyakran hallucinál mezőket. Mi a megoldás?",
        "en": "Your enterprise supergraph is 45,000 tokens and the agent hallucinates fields. Best fix?",
        "zh": "企业超级图高达 45,000 Token 导致智能体频繁幻觉字段，最佳方案是？"
      },
      "options": [
        {
          "hu": "Szemantikus Schema RAG (top-K típus + tranzitív zárás) + `validate(schema, ast)` kapu",
          "en": "Semantic Schema RAG (top-K types + transitive closure) + `validate(schema, ast)` gate",
          "zh": "语义 Schema RAG（Top-K 类型 + 传递依赖闭包）+ `validate(schema, ast)` 门禁"
        },
        {
          "hu": "Töröld a típusok 90%-át",
          "en": "Delete 90% of types",
          "zh": "删掉 90% 类型"
        },
        {
          "hu": "Kapcsold ki a validációt",
          "en": "Disable validation",
          "zh": "关闭校验"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "95%-kal kisebb kontextus + determinisztikus AST-ellenőrzés.",
        "en": "95% smaller context paired with deterministic AST verification.",
        "zh": "上下文缩小 95% 且具备确定性 AST 校验。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Dupla számlázás timeoutnál",
        "en": "Agent Router #2: Duplicate Mutation on Retry",
        "zh": "智能体路由 #2：超时重试导致重复变更"
      },
      "scenario": {
        "hu": "Egy ágens timeout után újraküldte a `createOrder` mutációt és 2 rendelés jött létre. Mit adj hozzá?",
        "en": "An agent retried `createOrder` after a timeout and created 2 orders. What must the schema require?",
        "zh": "智能体超时重试 `createOrder` 导致重复下单，Schema 必须增加什么？"
      },
      "options": [
        {
          "hu": "Kötelező `idempotencyKey: ID!` mezőt a `CreateOrderInput`-ban + szerveroldali deduplikációt",
          "en": "Required `idempotencyKey: ID!` on `CreateOrderInput` with server-side replay dedup",
          "zh": "在 `CreateOrderInput` 中强制要求 `idempotencyKey: ID!` 并在服务端做幂等去重"
        },
        {
          "hu": "Nagyobb timeoutot",
          "en": "Longer timeout only",
          "zh": "只调大超时"
        },
        {
          "hu": "Több replikát",
          "en": "More replicas",
          "zh": "加副本"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az idempotencia-kulcs garantálja az egyszeri végrehajtást hálózati hibáknál is.",
        "en": "Idempotency keys guarantee at-most-once execution across retries.",
        "zh": "幂等键保证网络重试下的最多一次执行语义。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: PII kiszivárgás LLM-be",
        "en": "Agent Router #3: PII Leak to LLM",
        "zh": "智能体路由 #3：隐私泄露给大模型"
      },
      "scenario": {
        "hu": "Ügyfélszolgálati ágens kérdezi le a GraphQL API-t, de nem láthatja a telefonszámokat. Hogyan véded ki?",
        "en": "A support agent queries GraphQL but must never receive phone numbers. Best enforcement?",
        "zh": "客服智能体查询 GraphQL 但严禁获取手机号，最佳防护方式是？"
      },
      "options": [
        {
          "hu": "Szerveroldali `@redact(roles: [AGENT])` direktíva / field-level policy + Trusted Documents",
          "en": "Server-side `@redact(roles: [AGENT])` directive / field policy + Trusted Documents",
          "zh": "服务端 `@redact(roles: [AGENT])` 指令/字段策略 + 可信文档白名单"
        },
        {
          "hu": "Kérd meg a promptban, hogy ne olvassa el",
          "en": "Ask the LLM to ignore phone numbers",
          "zh": "在提示词里叫它别看"
        },
        {
          "hu": "CSS `display:none`",
          "en": "CSS `display:none`",
          "zh": "用 CSS 隐藏"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az érzékeny adat sosem lépheti át a szerver határát az ágens felé.",
        "en": "Sensitive fields must be redacted server-side before reaching the agent.",
        "zh": "敏感字段必须在服务端脱敏，绝不触达智能体。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Lab #1: Kurált műveletek",
        "en": "MCP Lab #1: Curated Persisted Tools",
        "zh": "MCP 实验 #1：受控持久化工具"
      },
      "question": {
        "hu": "Miért jobb a `get_weather_report` MCP eszköz a nyers `run_arbitrary_graphql` eszköznél?",
        "en": "Why prefer a curated `get_weather_report` MCP tool over an open `run_arbitrary_graphql` tool?",
        "zh": "为什么受控的 `get_weather_report` MCP 工具优于开放的 `run_arbitrary_graphql`？"
      },
      "code": "tools: [{ name: \"get_weather_report\", persistedDoc: \"sha256:8f4e\" }]",
      "options": [
        {
          "hu": "Előre auditált költség, fix engedélyezett mezők, nulla injekció vagy alias-bomba",
          "en": "Pre-audited cost, fixed safe fields, zero injection or alias-bomb risk",
          "zh": "预审计查询成本、固定安全字段，零注入与别名炸弹风险"
        },
        {
          "hu": "Nem működik JSON-nal",
          "en": "Doesn't use JSON",
          "zh": "不用 JSON"
        },
        {
          "hu": "Lassabb",
          "en": "It is slower",
          "zh": "更慢"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Minden éles MCP-GraphQL bridge Trusted Documents-re épül.",
        "en": "Production MCP-GraphQL bridges should always run on Trusted Documents.",
        "zh": "生产级 MCP-GraphQL 桥接应始终基于可信文档运行。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #2: Olvasó AST őr",
        "en": "MCP Lab #2: Read-Only AST Guard",
        "zh": "MCP 实验 #2：只读 AST 守卫"
      },
      "question": {
        "hu": "Ha belső elemző ágens mégis dinamikus query-t írhat, melyik 2 ellenőrzés kötelező?",
        "en": "If an internal analyst agent can write dynamic queries, which 2 checks are mandatory?",
        "zh": "若允许内部分析智能体写动态查询，哪两项校验必不可少？"
      },
      "code": "const doc = parse(sqlOrGql);",
      "options": [
        {
          "hu": "`operation === 'query'` AST ellenőrzés + `validate(schema, doc)` + mélység/költség limit",
          "en": "`operation === 'query'` AST check + `validate(schema, doc)` + depth/cost caps",
          "zh": "`operation === 'query'` AST 检查 + `validate(schema, doc)` + 深度/成本上限"
        },
        {
          "hu": "Csak `query.length < 5000`",
          "en": "`query.length < 5000` only",
          "zh": "只检查长度"
        },
        {
          "hu": "Semmilyen ellenőrzés",
          "en": "No checks needed",
          "zh": "不需要检查"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A 3 fék együtt kizárja a mutációt, a hallucinált mezőt és a DoS-t.",
        "en": "Together they block mutations, hallucinated fields, and DoS queries.",
        "zh": "三管齐下，阻断变更、字段幻觉与 DoS。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #3: OpenAPI 3.1 -> MCP",
        "en": "MCP Lab #3: OpenAPI 3.1 to MCP Schema",
        "zh": "MCP 实验 #3：OpenAPI 3.1 转 MCP Schema"
      },
      "question": {
        "hu": "Hogyan ábrázolod JSON Schema / OpenAPI 3.1-ben a nullable `tempC` mezőt?",
        "en": "How do you express nullable `tempC` cleanly in OpenAPI 3.1 / MCP JSON Schema?",
        "zh": "在 OpenAPI 3.1 / MCP JSON Schema 中如何规范表示可空 `tempC`？"
      },
      "code": "tempC: { ??? }",
      "options": [
        {
          "hu": "`{ type: [\"number\", \"null\"] }`",
          "en": "`{ type: [\"number\", \"null\"] }`",
          "zh": "`{ type: [\"number\", \"null\"] }`"
        },
        {
          "hu": "`{ type: \"number\", default: 0 }`",
          "en": "`{ type: \"number\", default: 0 }`",
          "zh": "`{ type: \"number\", default: 0 }`"
        },
        {
          "hu": "`{ type: \"any\" }`",
          "en": "`{ type: \"any\" }`",
          "zh": "`{ type: \"any\" }`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`default: 0` megsemmisítené a `null` offline szemantikát!",
        "en": "`default: 0` would destroy `null` offline semantics!",
        "zh": "`default: 0` 会彻底破坏 `null` 离线语义！"
      }
    }
  ]
};
