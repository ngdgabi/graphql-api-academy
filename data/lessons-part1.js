window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "sdl-basics",
    "num": 1,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Első GraphQL SDL séma és típusok",
      "en": "First GraphQL SDL Schema & Types",
      "zh": "首个 GraphQL SDL Schema 与类型系统"
    },
    "summary": {
      "hu": "Definiálj erősen típusozott objektumokat, skalárokat és `Query` gyökérmezőket SDL-ben.",
      "en": "Define strongly typed objects, scalars, and root `Query` fields in GraphQL SDL.",
      "zh": "用 GraphQL SDL 定义强类型对象、标量与根 `Query` 字段。"
    },
    "agenticNote": {
      "hu": "A géppel olvasható GraphQL séma tökéletes szerződés az AI ágenseknek: pontosan tudják, milyen mezőket kérhetnek le.",
      "en": "A machine-readable GraphQL schema gives AI agents an exact contract of valid fields and types.",
      "zh": "机器可读的 GraphQL Schema 为 AI 智能体提供了精确的字段与类型契约。"
    },
    "code": "type Station {\n  id: ID!\n  name: String!\n  tempC: Float\n}\ntype Query {\n  station(id: ID!): Station\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "type",
            "v": "Station"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Station` objektumtípus négy skalármezővel rendelkezik.",
          "en": "`Station` defines a typed domain object with scalar fields.",
          "zh": "`Station` 定义了带标量字段的强类型领域对象。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "tempC",
            "v": "Float (nullable)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `!` hiánya jelzi: `tempC` lehet `null` (offline szenzor), míg `0.0` valós mérés!",
          "en": "Omitting `!` lets `tempC` be `null` (offline) while `0.0` remains a real reading!",
          "zh": "省略 `!` 使 `tempC` 允许为 `null`（离线），而 `0.0` 是真实读数！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "root",
            "v": "Query.station"
          }
        ],
        "out": [
          "Schema valid: 2 types, 1 query root"
        ],
        "explain": {
          "hu": "A kliens pontosan a kért mezőket kapja meg — nincs overfetching.",
          "en": "Clients request only the exact fields they need — zero overfetching.",
          "zh": "客户端按需拉取精确字段，彻底告别冗余返回。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a felkiáltójel (`!`) a `name: String!` definícióban?",
        "en": "What does the exclamation mark (`!`) mean in `name: String!`?",
        "zh": "`name: String!` 中的感叹号（`!`）代表什么？"
      },
      "opts": [
        {
          "hu": "Non-Null: a mező garantáltan sosem adhat vissza `null` értéket",
          "en": "Non-Null: the field is guaranteed never to resolve to `null`",
          "zh": "非空类型（Non-Null）：保证该字段永不返回 `null`"
        },
        {
          "hu": "A mező titkosított",
          "en": "The field is encrypted",
          "zh": "该字段已加密"
        },
        {
          "hu": "A mező elavult",
          "en": "The field is deprecated",
          "zh": "该字段已废弃"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "GraphQL-ben minden mező alapból nullable; a `!` explicit non-null garanciát ad.",
        "en": "GraphQL fields are nullable by default; `!` makes them strictly non-null.",
        "zh": "GraphQL 字段默认可空，`!` 表示严格非空保证。"
      }
    }
  },
  {
    "id": "nullability-bubbling",
    "num": 2,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Nullability tervezés és hiba-buborékolás",
      "en": "Nullability Design & Error Bubbling",
      "zh": "可空性设计与错误冒泡"
    },
    "summary": {
      "hu": "Értsd meg, miért érdemes a külső hálózati mezőket nullable-ként tervezni részleges válaszokhoz.",
      "en": "Understand why external I/O fields should stay nullable to preserve partial data responses.",
      "zh": "理解为何外部 I/O 字段应保持可空，以支持优雅的部分数据响应。"
    },
    "agenticNote": {
      "hu": "Ha egy non-null `!` mező hibát dob, a GraphQL felfelé törli a szülő objektumot — nullable mezővel a többi adat túléli!",
      "en": "If a non-null `!` field throws, GraphQL nulls out its parent; nullable fields isolate failures cleanly!",
      "zh": "非空 `!` 字段报错会向上冒泡清空父对象，而可空字段可将局部故障隔离！"
    },
    "code": "type Station {\n  id: ID!\n  # Nullable so a dead sensor never wipes the whole dashboard:\n  liveTempC: Float\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "id",
            "v": "ID! (safe)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az azonosító mindig rendelkezésre áll az adatbázisból.",
          "en": "Identity fields are always present in storage, so `!` is safe.",
          "zh": "主键字段始终存在，标记 `!` 安全可靠。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "liveTempC",
            "v": "Float (partial-safe)"
          }
        ],
        "out": [
          "{\"data\":{\"station\":{\"id\":\"lake\",\"liveTempC\":null}},\"errors\":[...]}"
        ],
        "explain": {
          "hu": "Szenzorhiba esetén csak `liveTempC` lesz `null`, az állomás többi adata megmarad.",
          "en": "If the sensor fails, only `liveTempC` becomes `null` while the rest renders.",
          "zh": "传感器故障时仅 `liveTempC` 为 `null`，其余数据仍可正常渲染。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy `Non-Null` (`!`) mező resolverje hibát dob futás közben?",
        "en": "What happens if a resolver for a `Non-Null` (`!`) field throws an error?",
        "zh": "当 `Non-Null`（`!`）字段的解析器抛出异常时会发生什么？"
      },
      "opts": [
        {
          "hu": "A `null` hiba felfelé buborékol a legközelebbi nullable szülő mezőig",
          "en": "The `null` bubbles up to the nearest nullable ancestor field",
          "zh": "`null` 会向上冒泡，清空至最近的允许为空的祖先字段"
        },
        {
          "hu": "A GraphQL automatikusan 0-t ad vissza",
          "en": "GraphQL substitutes 0 automatically",
          "zh": "GraphQL 自动返回 0"
        },
        {
          "hu": "A szerver újraindul",
          "en": "The server restarts",
          "zh": "服务器重启"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért hagyd nullable-ön azokat a mezőket, amelyek külső hívást vagy szenzorolvasást végeznek.",
        "en": "Keep I/O-backed fields nullable so partial data degrades gracefully.",
        "zh": "依赖外部 I/O 的字段保持可空可实现优雅降级。"
      }
    }
  },
  {
    "id": "lists-nonnull",
    "num": 3,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Listák: `[Station!]!` vs `[Station]`",
      "en": "Lists: `[Station!]!` vs `[Station]`",
      "zh": "列表可空性：`[Station!]!` 对比 `[Station]`"
    },
    "summary": {
      "hu": "Különítsd el a lista és az elemei nullability-jét (`[Station!]!` = sose null lista, sose null elem).",
      "en": "Control list and item nullability separately (`[Station!]!` = non-null list of non-null items).",
      "zh": "精确控制列表本身与元素的可空性（`[Station!]!` = 列表与元素均不可空）。"
    },
    "agenticNote": {
      "hu": "Az `[Item!]!` típus megszünteti a kliensoldali és ágensoldali kettős null-ellenőrzést.",
      "en": "`[Item!]!` removes defensive double-null checks in TypeScript clients and AI agent parsers.",
      "zh": "`[Item!]!` 消除前端与智能体解析器中的双重空值防御判断。"
    },
    "code": "type Query {\n  # Always returns an array (possibly []), never null elements:\n  stations: [Station!]!\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "outer !",
            "v": "array never null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A külső `!` garantálja, hogy legalább üres `[]` tömb érkezik.",
          "en": "Outer `!` guarantees at least an empty `[]` array.",
          "zh": "外层 `!` 保证至少返回空数组 `[]`。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "inner !",
            "v": "no null items"
          }
        ],
        "out": [
          "{\"data\":{\"stations\":[]}}"
        ],
        "explain": {
          "hu": "A belső `!` kizárja a `[null, Station]` típusú lyukas tömböket.",
          "en": "Inner `!` eliminates `[null, Station]` holes inside the array.",
          "zh": "内层 `!` 杜绝数组中混入 `null` 元素的空洞。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik visszatérési érték érvényes a `[Station!]!` típusra?",
        "en": "Which value is valid for `[Station!]!`?",
        "zh": "下列哪个值符合 `[Station!]!` 类型？"
      },
      "opts": [
        {
          "hu": "`[]` (üres tömb)",
          "en": "`[]` (empty array)",
          "zh": "`[]`（空数组）"
        },
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        },
        {
          "hu": "`[null]`",
          "en": "`[null]`",
          "zh": "`[null]`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az üres tömb `[]` nem null, és nem tartalmaz null elemet — teljesen érvényes!",
        "en": "An empty array `[]` is non-null and has no null items.",
        "zh": "空数组 `[]` 自身非空且不含空元素，完全合法。"
      }
    }
  },
  {
    "id": "queries-variables",
    "num": 4,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Elnevezett Query-k és típusozott Változók",
      "en": "Named Operations & Typed Variables",
      "zh": "命名查询与强类型变量"
    },
    "summary": {
      "hu": "Mindig használj elnevezett műveletet (`query GetStation($id: ID!)`) és `$variables`-t sztring-összefűzés helyett.",
      "en": "Always use named operations (`query GetStation($id: ID!)`) and `$variables` instead of string interpolation.",
      "zh": "始终使用命名操作（`query GetStation($id: ID!)`）与 `$variables`，杜绝字符串拼接。"
    },
    "agenticNote": {
      "hu": "Az elnevezett műveletek elengedhetetlenek az APM metrikákhoz, APQ cache-hez és ágens-telemetriához.",
      "en": "Named operations enable per-operation APM metrics, persisted query caching, and agent telemetry.",
      "zh": "命名操作是按操作维度做 APM 监控、持久化查询缓存与智能体遥测的前提。"
    },
    "code": "query GetStation($id: ID!) {\n  station(id: $id) {\n    name\n    tempC\n  }\n}\n# Variables JSON: { \"id\": \"hill\" }",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "op",
            "v": "GetStation"
          },
          {
            "k": "$id",
            "v": "ID!"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `$id` változó külön JSON objektumban utazik, kiküszöbölve a GraphQL-injekciót.",
          "en": "`$id` travels in a separate variables payload, preventing GraphQL injection.",
          "zh": "`$id` 在独立 variables JSON 中传递，彻底阻断 GraphQL 注入。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "result",
            "v": "Hill 0.0C"
          }
        ],
        "out": [
          "{\"data\":{\"station\":{\"name\":\"Hill\",\"tempC\":0}}}"
        ],
        "explain": {
          "hu": "A kérés dokumentuma statikus marad, így a szerver gyorsítótárazhatja a lefordított AST-t!",
          "en": "Because the query text stays static, the server caches the parsed AST!",
          "zh": "查询文本保持静态，服务端可直接缓存解析后的 AST！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tilos felhasználói bemenetet közvetlenül beilleszteni a GraphQL query szövegébe?",
        "en": "Why must you pass user input via `$variables` instead of interpolating into the GraphQL query string?",
        "zh": "为什么必须通过 `$variables` 传参而不能拼接进 GraphQL 查询字符串？"
      },
      "opts": [
        {
          "hu": "Elkerüli a GraphQL injekciót, és lehetővé teszi a szerveroldali AST/APQ cache-t",
          "en": "Prevents GraphQL injection and unlocks server-side AST & persisted query caching",
          "zh": "防止 GraphQL 注入，并让服务端复用 AST 与持久化查询缓存"
        },
        {
          "hu": "A GraphQL nem támogat sztringeket",
          "en": "GraphQL has no strings",
          "zh": "GraphQL 不支持字符串"
        },
        {
          "hu": "Csak REST-ben működik",
          "en": "Only works in REST",
          "zh": "仅限 REST"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Statikus dokumentum + dinamikus JSON változók a GraphQL aranyszabálya.",
        "en": "Static operation documents plus dynamic JSON variables is a golden rule.",
        "zh": "静态操作文档配合动态 JSON 变量是 GraphQL 黄金法则。"
      }
    }
  },
  {
    "id": "mutations-inputs",
    "num": 5,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Mutációk, `input` típusok és Payload minta",
      "en": "Mutations, `input` Types & Payload Pattern",
      "zh": "变更操作、`input` 类型与 Payload 模式"
    },
    "summary": {
      "hu": "Csomagold a mutáció bemenetét egyetlen `input` objektumba, a választ pedig bővíthető `Payload` típusba.",
      "en": "Wrap mutation arguments in a single `input` type and return an extensible `Payload` object.",
      "zh": "将变更入参封装为单一 `input` 对象，并返回可扩展的 `Payload` 类型。"
    },
    "agenticNote": {
      "hu": "A `Payload` minta lehetővé teszi, hogy üzleti hibákat típusozottan adj vissza breaking change nélkül.",
      "en": "The Payload pattern lets you add typed user errors and metadata without breaking clients.",
      "zh": "Payload 模式支持无破坏性地扩展类型化业务错误与元数据。"
    },
    "code": "input RecordReadingInput {\n  stationId: ID!\n  tempC: Float\n}\ntype RecordReadingPayload {\n  station: Station\n  userError: String\n}\ntype Mutation {\n  recordReading(input: RecordReadingInput!): RecordReadingPayload!\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "input",
            "v": "RecordReadingInput"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tempC: Float` nullable, így offline jelentést (`null`) és `0.0`-t is fogad!",
          "en": "`tempC: Float` is nullable, accepting both `null` (offline) and `0.0` (freezing)!",
          "zh": "`tempC: Float` 可空，既能上报 `null`（离线）也能上报 `0.0`（冰点）！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "payload",
            "v": "non-null envelope"
          }
        ],
        "out": [
          "Mutation recordReading -> { station: { id: 'hill', tempC: 0 }, userError: null }"
        ],
        "explain": {
          "hu": "A jövőben új mezők adhatók a Payloadhoz a kliensek eltörése nélkül.",
          "en": "New fields can be added to the Payload later without breaking existing clients.",
          "zh": "未来可在 Payload 中新增字段而完全不破坏旧客户端。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes egyetlen `input: UpdateInput!` paramétert használni sok külön argumentum helyett?",
        "en": "Why wrap mutation args in a single `input: UpdateInput!` object?",
        "zh": "为什么推荐把变更参数封装进单一 `input: UpdateInput!` 对象？"
      },
      "opts": [
        {
          "hu": "Egyszerűbb változókezelés a kliensen és visszafelé kompatibilis bővíthetőség",
          "en": "Simplifies client variables and enables backward-compatible field evolution",
          "zh": "简化客户端变量传递，并支持向后兼容的字段演进"
        },
        {
          "hu": "A GraphQL csak 1 argumentumot enged",
          "en": "GraphQL allows only 1 argument",
          "zh": "GraphQL 只允许一个参数"
        },
        {
          "hu": "Kikapcsolja a validációt",
          "en": "Disables validation",
          "zh": "禁用校验"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Relay és modern Apollo sémák egységesen az Input + Payload mintát követik.",
        "en": "Relay and modern Apollo schemas standardize on Input + Payload.",
        "zh": "Relay 与现代 Apollo 规范均统一采用 Input + Payload 模式。"
      }
    }
  },
  {
    "id": "enums-unions",
    "num": 6,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "`enum`, `interface` és Tagged `union` hibák",
      "en": "`enum`, `interface` & Typed `union` Errors",
      "zh": "`enum`、`interface` 与联合类型错误建模"
    },
    "summary": {
      "hu": "Modellezd az üzleti hibákat első osztályú `union` ágakkal (`StationOk | StationOfflineError`).",
      "en": "Model domain errors as first-class `union` variants (`StationOk | StationOfflineError`).",
      "zh": "用一等 `union` 变体（`StationOk | StationOfflineError`）对业务错误进行强类型建模。"
    },
    "agenticNote": {
      "hu": "Az LLM kliensek és TypeScript codegen azonnal kimerítő `switch (__typename)` kódot generálnak belőle.",
      "en": "TypeScript codegen and AI clients turn union `__typename` variants into exhaustive `switch` checks.",
      "zh": "TypeScript 代码生成与 AI 客户端可基于 `__typename` 生成穷尽 `switch` 分支。"
    },
    "code": "enum SensorStatus { ONLINE OFFLINE }\ntype WarmestResult { station: Station! }\ntype TotalOutageError { message: String! }\nunion WeatherOutcome = WarmestResult | TotalOutageError",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "enum",
            "v": "ONLINE | OFFLINE"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `enum` véges, érvényesített értékhalmazt kényszerít ki.",
          "en": "`enum` restricts values to an explicit finite set.",
          "zh": "`enum` 严格限定有限合法取值集合。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "union",
            "v": "2 variants"
          }
        ],
        "out": [
          "__typename: \"TotalOutageError\" -> handled exhaustively"
        ],
        "explain": {
          "hu": "A kliens `... on WarmestResult` és `... on TotalOutageError` ágakkal dolgozik.",
          "en": "Clients branch safely with inline fragments `... on WarmestResult` and `... on TotalOutageError`.",
          "zh": "客户端通过内联片段 `... on WarmestResult` 与 `... on TotalOutageError` 安全分支。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik beépített meta-mezővel azonosítja a kliens egy `union` valódi konkrét típusát?",
        "en": "Which built-in meta-field tells the client the concrete type of a `union`?",
        "zh": "客户端用哪个内置元字段判断 `union` 的具体类型？"
      },
      "opts": [
        {
          "hu": "`__typename`",
          "en": "`__typename`",
          "zh": "`__typename`"
        },
        {
          "hu": "`typeof`",
          "en": "`typeof`",
          "zh": "`typeof`"
        },
        {
          "hu": "`__class`",
          "en": "`__class`",
          "zh": "`__class`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `__typename` a kliensoldali cache (Apollo/Relay) és a union-diszkrimináció alapja.",
        "en": "`__typename` powers both union narrowing and normalized client caches.",
        "zh": "`__typename` 是联合类型收窄与客户端归一化缓存的基石。"
      }
    }
  },
  {
    "id": "fragments-directives",
    "num": 7,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Fragmentek és `@include` / `@deprecated` direktívák",
      "en": "Fragments & `@include` / `@deprecated` Directives",
      "zh": "片段复用与 `@include` / `@deprecated` 指令"
    },
    "summary": {
      "hu": "Szervezz újrahasznosítható mezőcsoportokat fragmentekbe és kezeld az életciklust `@deprecated`-del.",
      "en": "Colocate reusable field selections in fragments and evolve APIs cleanly with `@deprecated`.",
      "zh": "用片段组织可复用字段选择，并用 `@deprecated` 平滑演进 API。"
    },
    "agenticNote": {
      "hu": "A `@deprecated(reason: ...)` direktíva lehetővé teszi az automatikus API migrációt ágensek számára.",
      "en": "`@deprecated(reason: ...)` lets migration agents rewrite legacy queries automatically.",
      "zh": "`@deprecated(reason: ...)` 让迁移智能体能够自动重写旧查询。"
    },
    "code": "fragment StationFields on Station {\n  id\n  name\n  tempC\n}\nquery Dashboard($withAudit: Boolean!) {\n  stations {\n    ...StationFields\n    updatedAt @include(if: $withAudit)\n  }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "fragment",
            "v": "StationFields"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fragment kiküszöböli a mezőlisták duplikálását több query-ben.",
          "en": "Fragments eliminate duplicated field lists across operations.",
          "zh": "片段消除多个查询间的重复字段声明。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "directive",
            "v": "@include"
          }
        ],
        "out": [
          "Dashboard query resolved with conditional updatedAt"
        ],
        "explain": {
          "hu": "`@include(if: $withAudit)` dinamikusan csak szükség esetén kéri le a költséges mezőt.",
          "en": "`@include(if: $withAudit)` skips expensive fields when not needed.",
          "zh": "`@include(if: $withAudit)` 按需拉取高开销字段。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan távolíts el biztonságosan egy régi mezőt egy éles GraphQL sémából?",
        "en": "How should you retire an old field in a live GraphQL schema?",
        "zh": "如何在生产 GraphQL Schema 中安全下线旧字段？"
      },
      "opts": [
        {
          "hu": "Jelöld `@deprecated(reason: \"Use tempC\")` direktívával, figyeld a használatot, majd 0 forgalomnál töröld",
          "en": "Mark it `@deprecated(reason: ...)`, monitor field usage telemetry, and remove once traffic hits 0",
          "zh": "先加 `@deprecated(reason: ...)` 标记，监控调用量归零后再移除"
        },
        {
          "hu": "Azonnal töröld ki éjszaka",
          "en": "Delete it immediately",
          "zh": "直接立刻删掉"
        },
        {
          "hu": "Nevezd át a szervert",
          "en": "Rename the server",
          "zh": "改服务器名"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A GraphQL egyik fő ereje a mezőszintű használat-követés (field usage analytics).",
        "en": "Field-level usage tracking makes zero-breaking schema evolution practical.",
        "zh": "字段级调用统计让零破坏演进成为现实。"
      }
    }
  },
  {
    "id": "custom-scalars",
    "num": 8,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Egyedi skalárok (`DateTime`, `JSON`, `Email`)",
      "en": "Custom Scalars (`DateTime`, `URL`, `Email`)",
      "zh": "自定义标量（`DateTime`、`URL`、`Email`）"
    },
    "summary": {
      "hu": "Validálj ISO-8601 időbélyegeket és URL-eket már a séma határán egyedi skalárral.",
      "en": "Enforce ISO-8601 timestamps and URLs right at the GraphQL boundary using custom scalars.",
      "zh": "在 GraphQL 边界用自定义标量强校验 ISO-8601 时间戳与 URL。"
    },
    "agenticNote": {
      "hu": "Kerüld az általános `JSON` skalárt, ahol csak lehet — a konkrét mezőtípusok adják az ágens típusbiztonságát!",
      "en": "Avoid untyped `JSON` scalars wherever possible so agents benefit from strict field schemas!",
      "zh": "尽量避免泛化的 `JSON` 标量，具体字段类型才能为智能体提供强校验！"
    },
    "code": "scalar DateTime\nscalar NonEmptyString\ntype Reading {\n  stationId: ID!\n  recordedAt: DateTime!\n  tempC: Float\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "scalar",
            "v": "DateTime (ISO-8601)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `DateTime` szerializáláskor és bemenet-validáláskor is ellenőrzi az ISO-8601 formátumot.",
          "en": "`DateTime` validates ISO-8601 format on both input parsing and output serialization.",
          "zh": "`DateTime` 在输入解析与输出序列化双向校验 ISO-8601 格式。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "recordedAt",
            "v": "2026-12-19T17:45:00Z"
          }
        ],
        "out": [
          "Scalar validation: ISO-8601 UTC passed"
        ],
        "explain": {
          "hu": "Érvénytelen dátum még a resolver futása előtt elutasításra kerül.",
          "en": "Invalid dates are rejected before resolver business logic ever runs.",
          "zh": "非法日期在进入解析器业务逻辑前即被拦截。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes mértékkel használni a nyers `scalar JSON` típust GraphQL-ben?",
        "en": "Why should you use untyped `scalar JSON` sparingly in GraphQL?",
        "zh": "为什么在 GraphQL 中应谨慎使用无类型的 `scalar JSON`？"
      },
      "opts": [
        {
          "hu": "Elveszti a GraphQL mezőszintű típusellenőrzését, introspekcióját és a kliensoldali mezőválasztást",
          "en": "It forfeits field-level type checking, introspection, and selective querying",
          "zh": "会丧失字段级类型校验、自省文档与按需选字段能力"
        },
        {
          "hu": "A GraphQL nem tud JSON-t visszaadni",
          "en": "GraphQL cannot serialize JSON",
          "zh": "GraphQL 无法序列化 JSON"
        },
        {
          "hu": "Túl gyors",
          "en": "It is too fast",
          "zh": "太快了"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Csak valóban dinamikus felhasználói metaadatokhoz használj `JSON` skalárt.",
        "en": "Reserve `JSON` scalars strictly for truly arbitrary user-defined metadata.",
        "zh": "仅在真正无固定结构的自定义元数据时才使用 `JSON` 标量。"
      }
    }
  },
  {
    "id": "pagination-relay",
    "num": 9,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Relay kurzor-alapú lapozás (`Connection` / `Edge`)",
      "en": "Relay Cursor Pagination (`Connection` / `Edge`)",
      "zh": "Relay 游标分页（`Connection` / `Edge`）"
    },
    "summary": {
      "hu": "Használj stabil kurzor-alapú lapozást (`first`/`after`, `PageInfo`) az instabil `offset/limit` helyett.",
      "en": "Use stable cursor pagination (`first`/`after`, `PageInfo`) instead of shifting `offset/limit`.",
      "zh": "使用稳定的游标分页（`first`/`after`、`PageInfo`）替代易漂移的 `offset/limit`。"
    },
    "agenticNote": {
      "hu": "A `first` felső korlátja (pl. max 100) megakadályozza, hogy egy ágens egyetlen kéréssel 1 millió sort kérjen le.",
      "en": "Capping `first` (e.g. max 100) prevents an agent from accidentally fetching 1M rows in one call.",
      "zh": "对 `first` 设上限（如最大 100）可防止智能体单次误拉百万行数据。"
    },
    "code": "type PageInfo {\n  hasNextPage: Boolean!\n  endCursor: String\n}\ntype ReadingEdge { cursor: String!, node: Reading! }\ntype ReadingConnection {\n  edges: [ReadingEdge!]!\n  pageInfo: PageInfo!\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "PageInfo",
            "v": "hasNextPage + endCursor"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kliens pontosan tudja, van-e még oldal és honnan folytassa.",
          "en": "Tells clients unambiguously whether another page exists and where to resume.",
          "zh": "明确告知客户端是否有下一页及续读游标。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "page",
            "v": "first: 20 (capped)"
          }
        ],
        "out": [
          "Returned 20 edges, hasNextPage: true, endCursor: \"Y3Vyc29yOjIw\""
        ],
        "explain": {
          "hu": "Új sorok beszúrása sem okoz duplikált vagy kimaradt elemeket lapozás közben!",
          "en": "Concurrent inserts never cause duplicate or skipped rows unlike `OFFSET`!",
          "zh": "并发插入时也不会像 `OFFSET` 那样出现重复或漏行！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a kurzor-alapú lapozás előnye az `OFFSET/LIMIT` módszerrel szemben?",
        "en": "Why is cursor pagination better than `OFFSET/LIMIT` for live feeds?",
        "zh": "在实时数据流中，游标分页相比 `OFFSET/LIMIT` 有何优势？"
      },
      "opts": [
        {
          "hu": "Nem csúsznak el az elemek új rekordok beszúrásakor, és nagy mélységnél is O(1) index-keresésű",
          "en": "No duplicate/skipped rows on live inserts and fast O(1) indexed seeks at deep pages",
          "zh": "实时写入不重复不漏行，且深分页仍保持 O(1) 索引定位"
        },
        {
          "hu": "Nem igényel adatbázist",
          "en": "Needs no database",
          "zh": "不需要数据库"
        },
        {
          "hu": "Csak 1 elemet ad vissza",
          "en": "Returns only 1 item",
          "zh": "只返回 1 条"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Relay Connection a GraphQL szabványos skálázható lapozási mintája.",
        "en": "Relay Connections are the industry standard for scalable GraphQL pagination.",
        "zh": "Relay Connection 是可扩展 GraphQL 分页的行业标准。"
      }
    }
  },
  {
    "id": "schema-inspector",
    "num": 10,
    "track": "schema",
    "tier": "free",
    "title": {
      "hu": "Séma-diff és breaking-change kapu (`graphql-inspector`)",
      "en": "Schema Diff & Breaking-Change Gate (`graphql-inspector`)",
      "zh": "Schema 差异比对与破坏性变更门禁"
    },
    "summary": {
      "hu": "Ellenőrizd minden PR-ben a séma visszafelé kompatibilitását `graphql-inspector diff`-fel.",
      "en": "Block accidental breaking schema changes in CI with `graphql-inspector diff`.",
      "zh": "在 CI 中用 `graphql-inspector diff` 自动拦截破坏性 Schema 变更。"
    },
    "agenticNote": {
      "hu": "Mielőtt egy ágens mezőt nevezne át vagy non-nullá tenne, a `graphql-inspector` vörös jelzéssel megállítja.",
      "en": "Stops coding agents immediately if they remove a field or tighten nullability in a breaking way.",
      "zh": "若编程智能体删除字段或破坏性收紧非空约束，门禁会立刻拦截。"
    },
    "code": "# Compare PR schema against main branch\nnpx graphql-inspector diff git:main:schema.graphql schema.graphql\n# Validate all client operations\nnpx graphql-inspector validate \"operations/*.graphql\" schema.graphql",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "diff",
            "v": "main vs PR"
          }
        ],
        "out": [
          "[success] No breaking changes detected (1 safe addition)"
        ],
        "explain": {
          "hu": "Új nullable mező biztonságos; mezőtörlés vagy új kötelező input argumentum BREAKING!",
          "en": "Adding a nullable field is safe; removing a field or adding a required input is BREAKING!",
          "zh": "新增可空字段安全；删除字段或新增必填入参属破坏性变更！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "ops",
            "v": "14/14 valid"
          }
        ],
        "out": [
          "[success] All 14 operations valid against schema.graphql"
        ],
        "explain": {
          "hu": "Ellenőrzi, hogy minden meglévő kliens-query érvényes marad-e.",
          "en": "Confirms every client operation still validates against the new schema.",
          "zh": "确保全部现有客户端查询对新 Schema 依然合法。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Az alábbiak közül melyik számít BREAKING (visszafelé nem kompatibilis) séma-változásnak?",
        "en": "Which of the following is a BREAKING GraphQL schema change?",
        "zh": "以下哪项属于破坏性（Breaking）GraphQL Schema 变更？"
      },
      "opts": [
        {
          "hu": "Új kötelező (`!`) argumentum hozzáadása egy létező query mezőhöz (alapérték nélkül)",
          "en": "Adding a new required (`!`) argument without a default to an existing field",
          "zh": "给现有字段新增无默认值的必填（`!`）参数"
        },
        {
          "hu": "Új mező hozzáadása egy objektumtípushoz",
          "en": "Adding a new field to an object type",
          "zh": "给对象类型新增字段"
        },
        {
          "hu": "`@deprecated` megjegyzés hozzáadása",
          "en": "Adding a `@deprecated` directive",
          "zh": "添加 `@deprecated` 指令"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A régi kliensek nem küldik az új kötelező argumentumot, így azonnal 400-as hibát kapnának.",
        "en": "Existing clients omit the new required arg and would immediately fail validation.",
        "zh": "旧客户端不会传该必填参数，会立即校验失败。"
      }
    }
  },
  {
    "id": "resolver-anatomy",
    "num": 11,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Resolver anatómia: `(parent, args, ctx, info)`",
      "en": "Resolver Anatomy: `(parent, args, ctx, info)`",
      "zh": "解析器结构：`(parent, args, ctx, info)`"
    },
    "summary": {
      "hu": "Értsd meg a 4 resolver argumentumot és tartsd a resolvereket vékonyan, az üzleti logikát a `ctx.services`-ben.",
      "en": "Keep resolvers thin using `(parent, args, ctx, info)` and delegate business logic to typed `ctx` services.",
      "zh": "善用 `(parent, args, ctx, info)` 保持解析器精简，将业务逻辑下沉至 `ctx` 服务层。"
    },
    "agenticNote": {
      "hu": "A vékony resolverek könnyen tesztelhetőek és újrahasznosíthatóak MCP tool handlerekből is!",
      "en": "Thin resolvers share the exact same domain service layer as your MCP tool handlers!",
      "zh": "精简解析器可直接与 MCP 工具处理器复用同一领域服务层！"
    },
    "code": "const resolvers = {\n  Query: {\n    station: (_parent, args, ctx) => ctx.weather.getStation(args.id),\n  },\n  Station: {\n    isFreezing: (station) => station.tempC !== null && station.tempC <= 0,\n  }\n};",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "args.id",
            "v": "\"hill\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Query.station` delegál a kérés-szintű `ctx.weather` szolgáltatásnak.",
          "en": "`Query.station` delegates cleanly to request-scoped `ctx.weather`.",
          "zh": "`Query.station` 委托给请求级 `ctx.weather` 服务。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "parent",
            "v": "{ id:'hill', tempC:0 }"
          }
        ],
        "out": [
          "isFreezing -> true (0 <= 0 and !== null)"
        ],
        "explain": {
          "hu": "A mező-resolver a `parent` objektumból számol — `null` esetén `false`, `0` esetén `true`!",
          "en": "Field resolver computes from `parent`: `null` yields `false`, while `0` yields `true`!",
          "zh": "字段解析器基于 `parent` 计算：`null` 返回 `false`，`0` 返回 `true`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit tartalmaz a resolver 3. paramétere (`ctx` / `context`)?",
        "en": "What belongs in the 3rd resolver argument (`context`)?",
        "zh": "解析器第 3 个参数（`context`）应存放什么？"
      },
      "opts": [
        {
          "hu": "Kérés-szintű erőforrások: bejelentkezett user, jogosultságok, DataLoaderek és DB/szolgáltatás kliensek",
          "en": "Per-request state: authenticated user, auth policy, DataLoaders, and service clients",
          "zh": "请求级状态：当前用户、鉴权策略、DataLoader 与服务客户端"
        },
        {
          "hu": "Globális jelszavak nyíltan",
          "en": "Plaintext passwords",
          "zh": "明文密码"
        },
        {
          "hu": "CSS stíluslapok",
          "en": "CSS stylesheets",
          "zh": "CSS 样式表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden HTTP kéréshez friss `context` készül, hogy a DataLoader cache ne keverje össze a felhasználókat!",
        "en": "Creating a fresh `context` per request isolates DataLoader caches across users.",
        "zh": "每次请求新建 `context` 可防止不同用户间串用 DataLoader 缓存。"
      }
    }
  },
  {
    "id": "n-plus-one-dataloader",
    "num": 12,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Az N+1 probléma és a `DataLoader` kötegelés",
      "en": "Solving the N+1 Problem with `DataLoader`",
      "zh": "用 `DataLoader` 解决 N+1 查询问题"
    },
    "summary": {
      "hu": "Válts ki 101 adatbázis-lekérdezést mindössze 2 lekérdezésre kérés-szintű `DataLoader` batchinggel.",
      "en": "Collapse 101 database queries down to 2 using per-request `DataLoader` batching.",
      "zh": "借助请求级 `DataLoader` 批处理将 101 次数据库查询合并为 2 次。"
    },
    "agenticNote": {
      "hu": "Kritikus szabály: a `DataLoader` batch függvényének PONTOSAN a bemeneti `keys` sorrendjében és hosszában kell visszaadnia az elemeket!",
      "en": "Critical contract: a `DataLoader` batch function MUST return results matching the exact order and length of `keys`!",
      "zh": "核心契约：`DataLoader` 批处理函数返回的结果数组必须与入参 `keys` 长度与顺序严格一致！"
    },
    "code": "const stationLoader = new DataLoader(async (ids) => {\n  const rows = await db.stationsByIds(ids);\n  const byId = new Map(rows.map((r) => [r.id, r]));\n  return ids.map((id) => byId.get(id) ?? null);\n});",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "batch",
            "v": "1 event loop tick"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `DataLoader` egy event-loop tick alatt összegyűjti az összes `.load(id)` hívást.",
          "en": "`DataLoader` coalesces all `.load(id)` calls made in the same tick.",
          "zh": "`DataLoader` 自动合并同一事件循环内的所有 `.load(id)` 调用。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "order",
            "v": "mapped by ids"
          }
        ],
        "out": [
          "SQL: SELECT * FROM stations WHERE id IN ('hill','park','lake') -- 1 query!"
        ],
        "explain": {
          "hu": "A `Map` visszarendezés garantálja az 1-az-1-hez illeszkedést még hiányzó ID esetén is (`null`).",
          "en": "`Map` lookup preserves exact key order and maps missing IDs cleanly to `null`.",
          "zh": "通过 `Map` 映射确保顺序严格对齐，缺失 ID 映射为 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tilos ugyanazt a `DataLoader` példányt megosztani több különböző felhasználó HTTP kérése között?",
        "en": "Why must you NEVER share one `DataLoader` instance across multiple user requests?",
        "zh": "为什么绝不能在多个用户请求间共享同一个 `DataLoader` 实例？"
      },
      "opts": [
        {
          "hu": "Kiszivárogtatná egyik felhasználó privát cache-elt adatait a másiknak és elavult adatot adna",
          "en": "It would leak one user's cached private data to another user and serve stale reads",
          "zh": "会导致跨用户泄露缓存的隐私数据并读取到过期数据"
        },
        {
          "hu": "A DataLoader csak 1 kulcsot bír",
          "en": "DataLoader only supports 1 key",
          "zh": "DataLoader 只支持 1 个键"
        },
        {
          "hu": "Lassabb a CPU",
          "en": "Slows down CPU",
          "zh": "拖慢 CPU"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig a `context` gyárban (`() => ({ loaders: createLoaders() })`) példányosítsd!",
        "en": "Always instantiate fresh DataLoaders inside the per-request `context` factory.",
        "zh": "始终在每请求的 `context` 工厂函数内实例化 DataLoader。"
      }
    }
  },
  {
    "id": "auth-directives",
    "num": 13,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Hitelesítés és mezőszintű `@auth` jogosultság",
      "en": "Authentication & Field-Level `@auth` Guards",
      "zh": "身份认证与字段级 `@auth` 权限守卫"
    },
    "summary": {
      "hu": "Érvényesíts szerepköröket sémából olvasott `@auth(requires: ADMIN)` direktívával vagy domain policy réteggel.",
      "en": "Enforce RBAC cleanly with `@auth(requires: ADMIN)` schema directives and domain policy checks.",
      "zh": "用 `@auth(requires: ADMIN)` 指令与领域策略层实施细粒度 RBAC 鉴权。"
    },
    "agenticNote": {
      "hu": "Az ágens tokenek csak a megengedett scope-ú mezőket olvashatják — az admin mutációk `FORBIDDEN`-t dobnak.",
      "en": "Agent tokens access only scoped read fields; admin mutations return `FORBIDDEN`.",
      "zh": "智能体令牌仅能读取授权作用域字段，管理员变更直接返回 `FORBIDDEN`。"
    },
    "code": "directive @auth(requires: Role = USER) on FIELD_DEFINITION\nenum Role { USER ADMIN AGENT }\ntype Mutation {\n  resetSensors: Boolean! @auth(requires: ADMIN)\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "directive",
            "v": "@auth on FIELD"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A direktíva már a sémában láthatóan dokumentálja a jogosultsági elvárást.",
          "en": "Documents authorization requirements directly in the SDL contract.",
          "zh": "直接在 SDL 契约中声明字段所需权限。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "caller",
            "v": "AGENT"
          },
          {
            "k": "required",
            "v": "ADMIN"
          }
        ],
        "out": [
          "GraphQLError: FORBIDDEN (requires ADMIN)"
        ],
        "explain": {
          "hu": "Az `AGENT` hívó nem indíthat `resetSensors` mutációt.",
          "en": "An `AGENT` token is blocked from calling `resetSensors`.",
          "zh": "`AGENT` 令牌无法调用 `resetSensors` 变更。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a legjobb gyakorlat jogosultság-ellenőrzésnél GraphQL-ben?",
        "en": "What is the best practice for authorization in GraphQL?",
        "zh": "GraphQL 鉴权的最佳实践是什么？"
      },
      "opts": [
        {
          "hu": "Központi üzleti/policy rétegben (és/vagy séma direktívával) ellenőrizni minden védett mezőnél és erőforrásnál",
          "en": "Enforce authorization in the business/policy layer (and/or schema directives) per resource",
          "zh": "在业务逻辑/策略层（并配合 Schema 指令）对每个受保护字段与资源做鉴权"
        },
        {
          "hu": "Csak a frontend gomb elrejtése",
          "en": "Only hide the UI button",
          "zh": "只隐藏前端按钮"
        },
        {
          "hu": "Minden query-t nyitva hagyni",
          "en": "Leave all queries public",
          "zh": "全部开放"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kliens bármilyen query-t küldhet a végpontnak — a szerveroldali policy az egyetlen valódi védelem.",
        "en": "Clients can craft arbitrary queries; server-side authorization is mandatory.",
        "zh": "客户端可任意构造查询，服务端鉴权是唯一可靠防线。"
      }
    }
  },
  {
    "id": "error-handling",
    "num": 14,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Strukturált `GraphQLError` kódok és maszkálás",
      "en": "Structured `GraphQLError` Codes & Masking",
      "zh": "结构化 `GraphQLError` 错误码与脱敏"
    },
    "summary": {
      "hu": "Térj vissza szabványos `extensions.code` hibakódokkal, és rejtsd el a belső SQL stack trace-eket élesben!",
      "en": "Return standard `extensions.code` identifiers while masking raw internal stack traces in production.",
      "zh": "返回规范 `extensions.code` 错误码，同时在生产环境屏蔽内部 SQL 堆栈信息。"
    },
    "agenticNote": {
      "hu": "A tiszta hibakód (`RATE_LIMITED`, `NOT_FOUND`) lehetővé teszi az ágens determinisztikus újrapróbálkozását.",
      "en": "Structured error codes (`RATE_LIMITED`, `NOT_FOUND`) let agents choose exact recovery strategies.",
      "zh": "规范错误码（`RATE_LIMITED`、`NOT_FOUND`）让智能体能精准决定恢复策略。"
    },
    "code": "throw new GraphQLError(\"Station not found\", {\n  extensions: { code: \"NOT_FOUND\", stationId: args.id }\n});\n// Production formatError masks unexpected DB errors -> INTERNAL_SERVER_ERROR",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "code",
            "v": "NOT_FOUND"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `extensions.code` gépileg olvasható, független a hibaüzenet nyelvezetétől.",
          "en": "`extensions.code` is stable and machine-readable across locales.",
          "zh": "`extensions.code` 跨语言稳定且机器可读。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "masking",
            "v": "stack hidden"
          }
        ],
        "out": [
          "{\"errors\":[{\"message\":\"Station not found\",\"extensions\":{\"code\":\"NOT_FOUND\"}}]}"
        ],
        "explain": {
          "hu": "Váratlan belső kivételek sosem szivárogtathatnak ki táblaneveket vagy jelszavakat.",
          "en": "Unexpected exceptions never leak table names or connection strings.",
          "zh": "未预期异常绝不泄露数据库表名或连接串。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a nyers SQL hibaüzenet visszaküldése a GraphQL `errors` tömbben?",
        "en": "Why is returning raw SQL error messages in GraphQL `errors` dangerous?",
        "zh": "为什么在 GraphQL `errors` 中直接返回原始 SQL 报错很危险？"
      },
      "opts": [
        {
          "hu": "Kiszivárogtatja a belső adatbázis-sémát, táblaneveket és infrastruktúra-részleteket",
          "en": "Leaks internal database schema, table names, and infrastructure details",
          "zh": "会泄露内部数据库表结构与基础设施细节"
        },
        {
          "hu": "Érvénytelen JSON lesz",
          "en": "Produces invalid JSON",
          "zh": "会导致 JSON 非法"
        },
        {
          "hu": "Túl rövid a válasz",
          "en": "Response is too short",
          "zh": "响应太短"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig használj `formatError` / error-masking réteget éles GraphQL szerveren.",
        "en": "Always enable error masking in production GraphQL servers.",
        "zh": "生产环境 GraphQL 服务器务必开启错误脱敏。"
      }
    }
  },
  {
    "id": "query-complexity",
    "num": 15,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Mélység- és komplexitás-korlátozás (DoS védelem)",
      "en": "Depth & Complexity Limiting (DoS Defense)",
      "zh": "查询深度与复杂度限制（防 DoS）"
    },
    "summary": {
      "hu": "Állíts meg körkörös, mélyen beágyazott query-ket (`depthLimit(6)` és `maxComplexity(500)`) végrehajtás előtt!",
      "en": "Reject deeply nested cyclic queries with `depthLimit(6)` and `maxComplexity(500)` before execution!",
      "zh": "在执行前用 `depthLimit(6)` 与 `maxComplexity(500)` 拦截深层循环嵌套查询！"
    },
    "agenticNote": {
      "hu": "Egy hibásan generált rekurzív ágens-query komplexitáskorlát nélkül másodpercek alatt térdre kényszerítheti a szervert.",
      "en": "Without cost caps, one runaway recursive query from an agent can CPU-starve your API.",
      "zh": "缺少复杂度上限时，智能体误生成的深层递归查询可在几秒内打垮 API。"
    },
    "code": "# Blocked query (depth 8 > max 5):\n# query { station { neighbors { neighbors { neighbors { ... } } } } }\nconst rules = [\n  depthLimit(5),\n  costLimit({ maximumCost: 500 })\n];",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "maxDepth",
            "v": "5"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az AST validációs fázisban (0 DB hívással!) elutasítja a túl mély fákat.",
          "en": "Rejects overly deep query ASTs during validation with zero DB hits.",
          "zh": "在 AST 校验阶段即拦截超深查询，零数据库开销。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "maxCost",
            "v": "500 pts"
          }
        ],
        "out": [
          "ValidationError: Query cost 1420 exceeds maximum 500"
        ],
        "explain": {
          "hu": "A lista-szorzók (`first: 100`) alapján számított költség megállítja a széles robbanást is.",
          "en": "Cost analysis accounts for list multipliers (`first: 100`) to stop wide queries too.",
          "zh": "成本分析还会结合列表乘数（`first: 100`）拦截横向爆炸查询。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor fut le a GraphQL mélység- és komplexitás-ellenőrzés?",
        "en": "When do GraphQL depth and complexity validation rules execute?",
        "zh": "GraphQL 深度与复杂度校验在哪个阶段执行？"
      },
      "opts": [
        {
          "hu": "A validációs fázisban, még MIELŐTT bármelyik resolver vagy adatbázis-hívás elindulna",
          "en": "During query validation BEFORE any resolver or database query runs",
          "zh": "在查询校验阶段，早于任何解析器或数据库调用"
        },
        {
          "hu": "Csak a válasz elküldése után",
          "en": "After sending the response",
          "zh": "发送响应之后"
        },
        {
          "hu": "Csak a böngészőben",
          "en": "Only in the browser",
          "zh": "仅在浏览器端"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a rosszindulatú vagy hibás query szinte nulla szerver-erőforrást fogyaszt.",
        "en": "Blocks abusive queries at negligible CPU cost.",
        "zh": "以极低 CPU 开销拦截恶意或异常查询。"
      }
    }
  },
  {
    "id": "subscriptions-defer",
    "num": 16,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Valós idejű `Subscription`, `@defer` és `@stream`",
      "en": "Real-Time `Subscription`, `@defer` & `@stream`",
      "zh": "实时订阅 `Subscription`、`@defer` 与 `@stream`"
    },
    "summary": {
      "hu": "Továbbíts élő szenzor-eseményeket WebSocket/SSE `Subscription`-ön és streamelj lassú mezőket `@defer`-rel.",
      "en": "Push live telemetry over `Subscription` (SSE/WebSocket) and stream slow fields progressively with `@defer`.",
      "zh": "通过 `Subscription`（SSE/WebSocket）推送实时遥测，并用 `@defer` 渐进式流式返回慢字段。"
    },
    "agenticNote": {
      "hu": "Az AI-összefoglaló mező `@defer`-rel becsomagolva 5 ms alatt megjeleníti a számszerű adatokat, majd streameli a szöveget!",
      "en": "Wrapping an LLM summary field in `@defer` renders instant numeric telemetry while streaming AI text!",
      "zh": "给 LLM 摘要字段加上 `@defer`，即可毫秒级先呈现实测数值，再流式送达 AI 总结！"
    },
    "code": "subscription LiveWeather {\n  readingUpdated(stationIds: [\"hill\", \"park\", \"lake\"]) {\n    name\n    tempC\n  }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "transport",
            "v": "graphql-ws / SSE"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Tartós stream-kapcsolaton érkeznek a frissített mérések.",
          "en": "Pushes live updates over persistent WebSocket or SSE transport.",
          "zh": "通过持久化 WebSocket 或 SSE 连接实时推送更新。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "event",
            "v": "tempC: -2.0"
          }
        ],
        "out": [
          "event: { readingUpdated: { name: 'Park', tempC: -2 } }"
        ],
        "explain": {
          "hu": "Szenzor-leálláskor `tempC: null` esemény érkezik azonnal.",
          "en": "Sensor disconnect pushes `tempC: null` immediately.",
          "zh": "传感器断线时立刻推送 `tempC: null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire jó az inkrementális `@defer` direktíva egy GraphQL query-ben?",
        "en": "What problem does the incremental `@defer` directive solve?",
        "zh": "GraphQL 中的增量 `@defer` 指令解决什么问题？"
      },
      "opts": [
        {
          "hu": "Azonnal elküldi a gyors alapadatokat, a lassú (pl. AI) fragmentet pedig külön chunkban streameli",
          "en": "Delivers fast fields immediately while streaming slow (e.g. LLM) fragments as they finish",
          "zh": "先立即返回快字段，再把慢字段（如 LLM 摘要）分块流式送达"
        },
        {
          "hu": "Törli a választ",
          "en": "Deletes the response",
          "zh": "删除响应"
        },
        {
          "hu": "Letiltja a HTTPS-t",
          "en": "Disables HTTPS",
          "zh": "禁用 HTTPS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Drasztikusan javítja a Time-To-First-Byte élményt AI-bővített API-knál.",
        "en": "Dramatically improves perceived latency on AI-enriched GraphQL views.",
        "zh": "显著改善融合 AI 的 GraphQL 界面首屏响应体验。"
      }
    }
  },
  {
    "id": "persisted-queries",
    "num": 17,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Persisted Queries (APQ & Trusted Documents)",
      "en": "Persisted Queries & Trusted Documents",
      "zh": "持久化查询（APQ）与可信文档"
    },
    "summary": {
      "hu": "Cseréld le az élesben küldött tetszőleges query szövegeket előre regisztrált SHA-256 hash-ekre!",
      "en": "Replace arbitrary ad-hoc query text in production with pre-registered SHA-256 document IDs!",
      "zh": "在生产环境用预注册的 SHA-256 文档哈希替代任意动态查询文本！"
    },
    "agenticNote": {
      "hu": "A Trusted Documents (allowlist) teljesen megszünteti az ismeretlen query-k okozta DoS és adat-kaparás kockázatát.",
      "en": "Trusted Documents completely block arbitrary scraping and ad-hoc query DoS in production.",
      "zh": "可信文档白名单彻底封堵生产环境的任意抓取与畸形查询 DoS。"
    },
    "code": "# Client sends hash only (GET cacheable on CDN!):\n# GET /graphql?documentId=sha256:8f4e2a...&variables={\"id\":\"hill\"}\nconst trustedDocs = new Map([\n  [\"sha256:8f4e2a\", \"query GetStation($id:ID!){station(id:$id){name tempC}}\"]\n]);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "method",
            "v": "HTTP GET (CDN)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A rövid hash miatt GET kéréssel CDN-en is gyorsítótárazható!",
          "en": "Tiny hash URLs work over HTTP GET and cache directly at the CDN edge!",
          "zh": "短哈希支持 HTTP GET，可直接命中 CDN 边缘缓存！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "security",
            "v": "allowlist only"
          }
        ],
        "out": [
          "Trusted doc sha256:8f4e2a -> HIT (CDN 2ms)"
        ],
        "explain": {
          "hu": "Ismeretlen query hash azonnal elutasításra kerül élesben.",
          "en": "Unknown ad-hoc queries are rejected immediately in production.",
          "zh": "未注册的任意查询在生产环境被直接拒绝。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mely két fő előnyt ad a Trusted Documents (persisted operations) éles GraphQL API-n?",
        "en": "What two major benefits do Trusted Documents provide in production?",
        "zh": "生产环境启用 Trusted Documents（持久化操作）带来哪两大收益？"
      },
      "opts": [
        {
          "hu": "Tetszőleges rosszindulatú query-k blokkolása ÉS GET/CDN gyorsítótárazás kisebb payloaddal",
          "en": "Blocks arbitrary abusive queries AND enables compact GET/CDN edge caching",
          "zh": "阻断任意恶意查询，并支持轻量 GET 与 CDN 边缘缓存"
        },
        {
          "hu": "Nem kell séma",
          "en": "Removes the schema",
          "zh": "不需要 Schema"
        },
        {
          "hu": "Letiltja a változókat",
          "en": "Disables variables",
          "zh": "禁用变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Meta, GitHub és Shopify egyaránt Trusted Documents-szel védi GraphQL végpontjait.",
        "en": "Meta, GitHub, and Shopify all secure production GraphQL via persisted allowlists.",
        "zh": "Meta、GitHub 与 Shopify 均以持久化白名单保护生产 GraphQL。"
      }
    }
  },
  {
    "id": "graphql-testing",
    "num": 18,
    "track": "resolvers",
    "tier": "free",
    "title": {
      "hu": "Resolver és szerződés-tesztelés",
      "en": "Resolver & Contract Testing",
      "zh": "解析器与契约测试"
    },
    "summary": {
      "hu": "Futtass in-memory `execute()` teszteket fagyhullám, `0°C` és `null` esetekre HTTP szerver indítása nélkül.",
      "en": "Run fast in-memory `execute()` tests for cold-snap, `0°C`, and `null` cases without HTTP overhead.",
      "zh": "无需启动 HTTP 服务，直接内存执行 `execute()` 测试寒潮、`0°C` 与 `null` 场景。"
    },
    "agenticNote": {
      "hu": "A 10 ms-os szerződéstesztek alkotják a GraphQL önjavító ágens gyors visszacsatolási hurkát.",
      "en": "10ms contract tests power the instant feedback loop for self-healing GraphQL agents.",
      "zh": "10ms 级契约测试为自愈型 GraphQL 智能体提供极速反馈。"
    },
    "code": "const res = await graphql({\n  schema,\n  source: \"query { weatherReport { status warmest { name tempC } } }\",\n  contextValue: mockCtx({ hill: 0, park: -4, lake: null })\n});\nassert.equal(res.data.weatherReport.warmest.tempC, 0);",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "mock",
            "v": "Hill=0, Park=-4, Lake=null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Determinisztikus teszt-kontextus nulla hálózati függőséggel.",
          "en": "Deterministic test context with zero network flakiness.",
          "zh": "确定性测试上下文，零网络抖动。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "assert",
            "v": "tempC === 0"
          }
        ],
        "out": [
          "PASS: 0C beats -4C while null lake stays offline (6ms)"
        ],
        "explain": {
          "hu": "Igazolja, hogy a GraphQL séma pontosan megőrzi a `0` számértéket.",
          "en": "Verifies GraphQL preserves exact numeric `0` distinct from `null`.",
          "zh": "验证 GraphQL 精确保留数值 `0` 而非 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `graphql({ schema, source, contextValue })` teszteket írni a tiszta unit tesztek mellett?",
        "en": "Why run `graphql({ schema, source, contextValue })` tests alongside unit tests?",
        "zh": "除了单元测试外，为什么还要写 `graphql({ schema, source, contextValue })` 集成测试？"
      },
      "opts": [
        {
          "hu": "Teljes egészében ellenőrzi a séma-validációt, nullability buborékolást és szerializálást is",
          "en": "Exercises full SDL validation, nullability bubbling, and scalar serialization end-to-end",
          "zh": "端到端覆盖 SDL 校验、可空冒泡与标量序列化"
        },
        {
          "hu": "Mert a unit tesztek nem futnak Node-ban",
          "en": "Unit tests don't run in Node",
          "zh": "Node 不能跑单元测试"
        },
        {
          "hu": "Csak CSS-t tesztel",
          "en": "Tests only CSS",
          "zh": "只测 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `graphql()` végrehajtó elkapja a séma és resolver közötti típus-eltéréseket is.",
        "en": "Catches schema-to-resolver type mismatches before deployment.",
        "zh": "在上线前捕获 Schema 与解析器之间的类型偏差。"
      }
    }
  },
  {
    "id": "federation-subgraphs",
    "num": 19,
    "track": "federation",
    "tier": "free",
    "title": {
      "hu": "Apollo Federation 2 és `@key` entitások",
      "en": "Apollo Federation 2 & `@key` Entities",
      "zh": "Apollo Federation 2 与 `@key` 联邦实体"
    },
    "summary": {
      "hu": "Egyesíts több autonóm csapat GraphQL subgraphját egyetlen egységes supergraph-ba `@key` entitásokkal.",
      "en": "Compose multiple independent team subgraphs into one unified supergraph with `@key` entities.",
      "zh": "用 `@key` 实体将多个独立团队的子图合成为统一超级图（Supergraph）。"
    },
    "agenticNote": {
      "hu": "Az AI ágens egyetlen supergraph végponton éri el a Weather, Billing és Alerts subgraphokat!",
      "en": "AI agents query Weather, Billing, and Alerts seamlessly through one unified supergraph endpoint!",
      "zh": "AI 智能体只需对接一个超级图网关，即可跨天气、账单与告警子图统一查询！"
    },
    "code": "# sensors subgraph\ntype Station @key(fields: \"id\") {\n  id: ID!\n  name: String!\n  tempC: Float\n}\n# alerts subgraph extends Station:\nextend type Station @key(fields: \"id\") {\n  id: ID! @external\n  activeAlerts: [String!]!\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "@key",
            "v": "id"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `@key(fields: \"id\")` teszi a `Station`-t subgraph-okon átívelő entitássá.",
          "en": "`@key(fields: \"id\")` enables cross-subgraph entity resolution.",
          "zh": "`@key(fields: \"id\")` 让 `Station` 支持跨子图实体解析。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "extend",
            "v": "activeAlerts"
          }
        ],
        "out": [
          "Supergraph composed: sensors + alerts -> Station(id, name, tempC, activeAlerts)"
        ],
        "explain": {
          "hu": "A Router query-tervet készít és párhuzamosan összefűzi a két subgraph válaszát.",
          "en": "The Router builds a query plan and stitches both subgraphs transparently.",
          "zh": "路由器自动生成查询计划并透明拼接两个子图的结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit határoz meg a `@key(fields: \"id\")` direktíva Apollo Federationben?",
        "en": "What does `@key(fields: \"id\")` define in Apollo Federation?",
        "zh": "Apollo Federation 中的 `@key(fields: \"id\")` 定义了什么？"
      },
      "opts": [
        {
          "hu": "Az entitás egyedi összekapcsoló kulcsát, amellyel más subgraphok kiterjeszthetik és feloldhatják",
          "en": "The entity's unique join key so other subgraphs can reference and extend it",
          "zh": "实体的跨子图唯一关联键，供其他子图引用和扩展"
        },
        {
          "hu": "Egy titkosítási kulcsot",
          "en": "An encryption key",
          "zh": "加密密钥"
        },
        {
          "hu": "A HTTP portot",
          "en": "The HTTP port",
          "zh": "HTTP 端口"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A cél subgraph `__resolveReference` metódusa ez alapján tölti be a mezőket (lehetőleg DataLoaderrel!).",
        "en": "Subgraphs resolve entity references via `__resolveReference` (backed by DataLoader).",
        "zh": "子图通过 `__resolveReference`（配合 DataLoader）批量解析实体引用。"
      }
    }
  },
  {
    "id": "supergraph-yaml",
    "num": 20,
    "track": "federation",
    "tier": "free",
    "title": {
      "hu": "`supergraph.yaml` és Rover kompozíció",
      "en": "`supergraph.yaml` & Rover Composition",
      "zh": "`supergraph.yaml` 与 Rover 超级图合成"
    },
    "summary": {
      "hu": "Komponálj és ellenőrizz több subgraphot build-időben `rover supergraph compose`-szal.",
      "en": "Compose and validate multi-team subgraphs at build time with `rover supergraph compose`.",
      "zh": "在构建期用 `rover supergraph compose` 合成并校验多团队子图。"
    },
    "agenticNote": {
      "hu": "A kompozíciós ellenőrzés még deploy előtt elkapja a két csapat közti típusütközéseket.",
      "en": "Build-time composition catches cross-team type conflicts before any subgraph deploys.",
      "zh": "构建期合成在任意子图上线前即可拦截跨团队类型冲突。"
    },
    "code": "# supergraph.yaml\nfederation_version: =2.9.0\nsubgraphs:\n  sensors:\n    routing_url: http://sensors.internal/graphql\n    schema: { file: ./subgraphs/sensors.graphql }\n  alerts:\n    routing_url: http://alerts.internal/graphql\n    schema: { file: ./subgraphs/alerts.graphql }",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "fed",
            "v": "=2.9.0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Rögzített Federation verzió a determinisztikus CI kompozícióhoz.",
          "en": "Pinned Federation version guarantees deterministic composition in CI.",
          "zh": "锁定 Federation 版本确保 CI 合成结果完全确定。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "subgraphs",
            "v": "sensors + alerts"
          }
        ],
        "out": [
          "rover supergraph compose --config supergraph.yaml -> supergraph.graphql OK"
        ],
        "explain": {
          "hu": "Egyetlen ellenőrzött `supergraph.graphql` artefaktot ad a Routernek.",
          "en": "Outputs one verified `supergraph.graphql` artifact for the Router.",
          "zh": "输出一份经校验的 `supergraph.graphql` 产物供路由器加载。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor derülnek ki a típusütközések két federated subgraph között?",
        "en": "When are type conflicts between federated subgraphs caught?",
        "zh": "联邦子图之间的类型冲突在何时被捕获？"
      },
      "opts": [
        {
          "hu": "Már a CI kompozíció (`rover supergraph compose`) során, élesítés előtt",
          "en": "At build/CI time during `rover supergraph compose`, before deployment",
          "zh": "在上线前的 CI 合成阶段（`rover supergraph compose`）"
        },
        {
          "hu": "Csak éles felhasználói hibánál",
          "en": "Only when users crash in prod",
          "zh": "只能等线上用户报错"
        },
        {
          "hu": "Soha",
          "en": "Never",
          "zh": "永远不会发现"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a Federation egyik legnagyobb szervezeti előnye nagy csapatoknál.",
        "en": "Build-time composition safety is why large orgs adopt Federation.",
        "zh": "构建期合成校验是大型组织采用联邦架构的核心原因。"
      }
    }
  },
  {
    "id": "rest-openapi-interop",
    "num": 21,
    "track": "federation",
    "tier": "free",
    "title": {
      "hu": "GraphQL + OpenAPI / REST együttműködés",
      "en": "GraphQL & OpenAPI / REST Interoperability",
      "zh": "GraphQL 与 OpenAPI / REST 协同架构"
    },
    "summary": {
      "hu": "Válaszd a megfelelőt: REST/OpenAPI publikus webhookokhoz és fájlokhoz, GraphQL összetett kliens- és ágens-gráfokhoz.",
      "en": "Pick the right tool: REST/OpenAPI for webhooks and binary uploads, GraphQL for rich client & agent graphs.",
      "zh": "因地制宜：公开 Webhook 与文件上传用 REST/OpenAPI，复杂客户端与智能体图谱用 GraphQL。"
    },
    "agenticNote": {
      "hu": "GraphQL Connectorokkal meglévő OpenAPI/REST végpontok is azonnal beemelhetők a supergraph-ba.",
      "en": "GraphQL Connectors wrap legacy REST/OpenAPI services directly into your typed supergraph.",
      "zh": "借助 GraphQL 连接器可直接将既有 REST/OpenAPI 接口编入超级图。"
    },
    "code": "# REST/OpenAPI for binary upload; GraphQL BFF for aggregated views:\n# POST /v1/uploads/firmware   (REST multipart)\n# POST /graphql               (Typed domain graph)\ntype Station {\n  id: ID!\n  firmwareUrl: String\n  tempC: Float\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "REST",
            "v": "binary + webhooks"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Bináris feltöltésnél és külső webhookoknál (pl. Stripe) a REST/OpenAPI az ideális.",
          "en": "REST/OpenAPI excels for multipart uploads and third-party webhooks like Stripe.",
          "zh": "二进制上传与第三方 Webhook（如 Stripe）首选 REST/OpenAPI。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "GraphQL",
            "v": "typed BFF graph"
          }
        ],
        "out": [
          "Hybrid API Gateway: OpenAPI 3.1 + GraphQL Supergraph active"
        ],
        "explain": {
          "hu": "A kettő nem ellenség, hanem kiegészíti egymást modern platformokon.",
          "en": "REST and GraphQL complement each other seamlessly in modern platforms.",
          "zh": "REST 与 GraphQL 在现代平台中相辅相成。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik feladathoz érdemes inkább REST/OpenAPI végpontot használni GraphQL mutáció helyett?",
        "en": "Which use case is typically cleaner over REST/OpenAPI than GraphQL?",
        "zh": "哪种场景通常用 REST/OpenAPI 比 GraphQL 更合适？"
      },
      "opts": [
        {
          "hu": "Nagy bináris fájlfeltöltések és külső fizetési webhookok (pl. Stripe aláírt raw body)",
          "en": "Large binary file streams and third-party webhooks requiring raw signed HTTP bodies (e.g. Stripe)",
          "zh": "大文件二进制流上传以及需要原始签名体的第三方 Webhook（如 Stripe）"
        },
        {
          "hu": "Több entitást összekapcsoló mobil dashboard",
          "en": "Multi-entity mobile dashboards",
          "zh": "聚合多实体的移动端看板"
        },
        {
          "hu": "Mezőszintű overfetching csökkentése",
          "en": "Reducing field overfetching",
          "zh": "减少字段冗余"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A jó API-tervező mindig a feladathoz választ protokollt.",
        "en": "Pragmatic API architects choose the best protocol per boundary.",
        "zh": "务实的 API 架构师会按边界选择最合适的协议。"
      }
    }
  },
  {
    "id": "idempotency-keys",
    "num": 22,
    "track": "federation",
    "tier": "free",
    "title": {
      "hu": "Idempotencia kulcsok API mutációkban",
      "en": "Idempotency Keys in API Mutations",
      "zh": "API 变更中的幂等键设计"
    },
    "summary": {
      "hu": "Tegyél kötelező `idempotencyKey: ID!` mezőt pénzügyi és deploy mutációkba, hogy az újrapróbálkozás ne duplikáljon!",
      "en": "Require `idempotencyKey: ID!` on billing or deploy mutations so network retries never double-execute!",
      "zh": "在计费与发布变更中强制要求 `idempotencyKey: ID!`，确保重试绝不重复执行！"
    },
    "agenticNote": {
      "hu": "Az AI ágensek időtúllépésnél gyakran újrapróbálnak — idempotencia nélkül kétszer terhelnék a kártyát!",
      "en": "AI agents retry aggressively on timeouts — without idempotency keys they risk double-charging!",
      "zh": "AI 智能体遇超时会自动重试——没有幂等键极易引发重复扣款！"
    },
    "code": "input TriggerAlertInput {\n  idempotencyKey: ID!\n  stationId: ID!\n  severity: String!\n}\n# Server caches outcome by idempotencyKey for 24h",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "key",
            "v": "UUID v4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kliens/ágens generál egy egyedi kulcsot a művelethez, és retry esetén ugyanazt küldi újra.",
          "en": "Client/agent generates one UUID per intent and reuses it on retry.",
          "zh": "客户端或智能体为每次意图生成一个 UUID，重试时复用同一键。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "dedup",
            "v": "24h store"
          }
        ],
        "out": [
          "Retry with same idempotencyKey -> replayed original response (0 duplicates)"
        ],
        "explain": {
          "hu": "A szerver másodszorra nem futtatja újra a mellékhatást, csak visszaadja az eredeti választ.",
          "en": "Server returns the stored original payload without duplicating side effects.",
          "zh": "服务端直接回放原响应，零重复副作用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál az `idempotencyKey` egy fizetési vagy riasztási mutációnál?",
        "en": "What does an `idempotencyKey` guarantee on a payment or alert mutation?",
        "zh": "支付或告警变更中的 `idempotencyKey` 保证什么？"
      },
      "opts": [
        {
          "hu": "Hogy hálózati timeout utáni újraküldésnél pontosan egyszer hajtódik végre a mellékhatás",
          "en": "Retrying after a network timeout executes the side effect at most once",
          "zh": "网络超时重试时副作用最多只执行一次"
        },
        {
          "hu": "Gyorsabb DNS-t",
          "en": "Faster DNS",
          "zh": "更快 DNS"
        },
        {
          "hu": "Titkosítja a jelszót",
          "en": "Encrypts passwords",
          "zh": "加密密码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Stripe-szintű API tervezési alapkövetelmény minden író művelethez.",
        "en": "A Stripe-grade API invariant for every non-idempotent write operation.",
        "zh": "所有非幂等写操作的 Stripe 级 API 设计基石。"
      }
    }
  },
  {
    "id": "rate-limiting-cost",
    "num": 23,
    "track": "federation",
    "tier": "free",
    "title": {
      "hu": "Költség-alapú Rate Limiting (Token Bucket)",
      "en": "Cost-Based Rate Limiting (Token Bucket)",
      "zh": "基于查询成本的令牌桶限流"
    },
    "summary": {
      "hu": "Ne csak kérés/perc alapon korlátozz — GraphQL-ben 1 kérés 500 pontnyi munkát is érhet!",
      "en": "Rate-limit by computed query cost points, not just requests/sec — 1 GraphQL call can do 500x work!",
      "zh": "不要只按 QPS 限流——按查询复杂度成本计费，因为 1 条 GraphQL 查询可能抵得上 500 次 REST 请求！"
    },
    "agenticNote": {
      "hu": "Adj vissza `extensions.cost` és `Retry-After` fejlécet, hogy az ágens intelligensen lassítson.",
      "en": "Return `extensions.cost` and `Retry-After` headers so agents back off cleanly.",
      "zh": "返回 `extensions.cost` 与 `Retry-After` 头，让智能体优雅退避。"
    },
    "code": "# Response extensions:\n{\n  \"data\": { \"stations\": [] },\n  \"extensions\": {\n    \"cost\": { \"requested\": 12, \"remaining\": 988, \"resetInSec\": 60 }\n  }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "cost",
            "v": "12 / 1000 pts"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Shopify/GitHub stílusú pont-alapú kvóta átláthatóan mutatja a fennmaradó keretet.",
          "en": "Shopify/GitHub-style point budgets expose remaining capacity transparently.",
          "zh": "类似 Shopify/GitHub 的积分预算透明展示剩余额度。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "backoff",
            "v": "remaining=988"
          }
        ],
        "out": [
          "Rate-limit status: 12 pts consumed, 988 remaining"
        ],
        "explain": {
          "hu": "Az ágens előre látja, ha közel a kvótahatár, elkerülve a 429 hibákat.",
          "en": "Agents throttle proactively before hitting HTTP 429.",
          "zh": "智能体可提前感知配额余量，避免触发 429。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért elégtelen a puszta kérés/másodperc (RPS) rate limit GraphQL API-kon?",
        "en": "Why is simple requests-per-second (RPS) rate limiting insufficient for GraphQL?",
        "zh": "为什么单纯的 RPS 限流对 GraphQL API 不够用？"
      },
      "opts": [
        {
          "hu": "Mert egyetlen aliased vagy beágyazott GraphQL kérés több száz mezőt/entitást kérhet le egyszerre",
          "en": "Because a single aliased or nested GraphQL query can fetch hundreds of resources at once",
          "zh": "因为单条带别名或嵌套的 GraphQL 查询即可一次拉取数百个资源"
        },
        {
          "hu": "Mert a GraphQL nem használ HTTP-t",
          "en": "GraphQL doesn't use HTTP",
          "zh": "GraphQL 不用 HTTP"
        },
        {
          "hu": "Mert nincs fejléc",
          "en": "No HTTP headers",
          "zh": "没有 HTTP 头"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A költség-alapú kvóta + alias limit megvédi a backend erőforrásokat.",
        "en": "Cost budgets plus alias limits protect backend compute accurately.",
        "zh": "成本配额搭配别名限制才能精准保护后端算力。"
      }
    }
  },
  {
    "id": "codegen-types",
    "num": 24,
    "track": "federation",
    "tier": "free",
    "title": {
      "hu": "End-to-End típusbiztonság (`graphql-codegen`)",
      "en": "End-to-End Type Safety (`graphql-codegen`)",
      "zh": "端到端类型安全（`graphql-codegen`）"
    },
    "summary": {
      "hu": "Generálj automatikusan TypeScript resolver- és kliens-típusokat közvetlenül a `schema.graphql`-ből.",
      "en": "Generate exact TypeScript resolver and client types straight from `schema.graphql`.",
      "zh": "直接从 `schema.graphql` 自动生成精确的 TypeScript 解析器与客户端类型。"
    },
    "agenticNote": {
      "hu": "Nulla kézi típus-szinkronizálás: ha a séma változik, a fordító azonnal jelzi minden érintett ágens-hívást!",
      "en": "Zero manual type drift: schema updates flag every impacted client and agent call at compile time!",
      "zh": "零手动类型漂移：Schema 一改，编译器立即标出所有受影响的客户端与智能体调用！"
    },
    "code": "# codegen.ts\nconst config = {\n  schema: \"schema.graphql\",\n  documents: \"src/**/*.graphql\",\n  generates: {\n    \"src/gql/\": { preset: \"client\" }\n  }\n};",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "source",
            "v": "schema.graphql"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A séma az egyetlen igazságforrás a szerver és kliens között.",
          "en": "Schema acts as the single source of truth across server and clients.",
          "zh": "Schema 作为服务端与客户端之间的唯一真相来源。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "output",
            "v": "typed DocumentNode"
          }
        ],
        "out": [
          "graphql-codegen: Generated typed hooks & resolvers (0 drift)"
        ],
        "explain": {
          "hu": "A `tempC: number | null` típus pontosan tükrözi a GraphQL nullability-t!",
          "en": "Generated `tempC: number | null` mirrors GraphQL nullability 1:1!",
          "zh": "生成的 `tempC: number | null` 1:1 映射 GraphQL 可空语义！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen TypeScript típust generál a `graphql-codegen` a `tempC: Float` (nem `!`) mezőre?",
        "en": "What TypeScript type does `graphql-codegen` generate for nullable `tempC: Float`?",
        "zh": "`graphql-codegen` 会为可空 `tempC: Float` 生成什么 TypeScript 类型？"
      },
      "opts": [
        {
          "hu": "`number | null | undefined` (vagy `Maybe<number>`)",
          "en": "`number | null | undefined` (or `Maybe<number>`)",
          "zh": "`number | null | undefined`（或 `Maybe<number>`）"
        },
        {
          "hu": "`string`",
          "en": "`string`",
          "zh": "`string`"
        },
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A TypeScript fordító így kikényszeríti a `tempC !== null` ellenőrzést a `0` vs `null` megkülönböztetéséhez!",
        "en": "TypeScript then forces explicit `tempC !== null` handling before math!",
        "zh": "TypeScript 借此强制开发者先判 `tempC !== null` 再做数值运算！"
      }
    }
  },
  {
    "id": "caching-control",
    "num": 25,
    "track": "federation",
    "tier": "free",
    "title": {
      "hu": "Mezőszintű `@cacheControl` és CDN Caching",
      "en": "Field-Level `@cacheControl` & Edge Caching",
      "zh": "字段级 `@cacheControl` 与边缘缓存"
    },
    "summary": {
      "hu": "Számítsd ki a válasz `Cache-Control` fejlécét a lekérdezett mezők legalacsonyabb `maxAge` és legszigorúbb `scope` értéke alapján.",
      "en": "Compute response `Cache-Control` from the lowest `maxAge` and strictest `scope` across selected fields.",
      "zh": "根据所选字段的最小 `maxAge` 与最严 `scope` 动态计算响应 `Cache-Control`。"
    },
    "agenticNote": {
      "hu": "Egyetlen `PRIVATE` felhasználói mező azonnal `private`-re állítja a választ, kizárva a CDN adat-szivárgást!",
      "en": "Selecting any `PRIVATE` field forces `Cache-Control: private`, preventing CDN cross-user leaks!",
      "zh": "只要选中任一 `PRIVATE` 字段即强制 `Cache-Control: private`，杜绝 CDN 跨用户泄露！"
    },
    "code": "enum CacheControlScope { PUBLIC PRIVATE }\ndirective @cacheControl(maxAge: Int, scope: CacheControlScope) on FIELD_DEFINITION\ntype Query {\n  stations: [Station!]! @cacheControl(maxAge: 30, scope: PUBLIC)\n  myApiKey: String @cacheControl(maxAge: 0, scope: PRIVATE)\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "stations",
            "v": "public max-age=30"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nyilvános időjárás-adat 30 másodpercig cache-elhető CDN-en.",
          "en": "Public weather readings cache cleanly at the CDN for 30s.",
          "zh": "公开气象数据可在 CDN 安全缓存 30 秒。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "myApiKey",
            "v": "private max-age=0"
          }
        ],
        "out": [
          "Combined query -> Cache-Control: private, max-age=0"
        ],
        "explain": {
          "hu": "Ha a kliens mindkettőt kéri, a legszigorúbb szabály (`private, max-age=0`) győz.",
          "en": "Combining both fields automatically downgrades to `private, max-age=0`.",
          "zh": "同时查询两者时自动降级为最严格的 `private, max-age=0`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi lesz a teljes válasz `Cache-Control` fejléce, ha egy query `PUBLIC (maxAge: 60)` és `PRIVATE (maxAge: 0)` mezőt is kér?",
        "en": "What is the overall `Cache-Control` when a query selects both `PUBLIC (maxAge: 60)` and `PRIVATE (maxAge: 0)` fields?",
        "zh": "当查询同时包含 `PUBLIC (maxAge: 60)` 与 `PRIVATE (maxAge: 0)` 字段时，整体 `Cache-Control` 是什么？"
      },
      "opts": [
        {
          "hu": "`private, max-age=0` (a legszigorúbb korlát nyer)",
          "en": "`private, max-age=0` (the strictest scope and lowest TTL win)",
          "zh": "`private, max-age=0`（最严作用域与最小 TTL 生效）"
        },
        {
          "hu": "`public, max-age=60`",
          "en": "`public, max-age=60`",
          "zh": "`public, max-age=60`"
        },
        {
          "hu": "`public, max-age=30`",
          "en": "`public, max-age=30`",
          "zh": "`public, max-age=30`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így sosem kerül privát adat publikus megosztott CDN cache-be.",
        "en": "Guarantees private data can never enter shared public CDN caches.",
        "zh": "确保隐私数据绝不会进入共享公共 CDN 缓存。"
      }
    }
  },
  {
    "id": "introspection-prod",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Introspekció kezelése és biztonság élesben",
      "en": "Production Introspection & Hardening",
      "zh": "生产环境自省控制与安全加固"
    },
    "summary": {
      "hu": "Kapcsold ki a nyilvános introspekciót publikus éles végponton, és használj schema registry-t a belső fejlesztéshez.",
      "en": "Disable unauthenticated introspection on public production APIs and serve schemas from a registry.",
      "zh": "在公网生产端点关闭未鉴权自省，改由 Schema Registry 供内部工具与开发使用。"
    },
    "agenticNote": {
      "hu": "Belső ágensek hitelesített schema registry-ből vagy verziózott `schema.graphql`-ből olvasnak.",
      "en": "Internal agents fetch schemas from an authenticated registry or versioned `schema.graphql`.",
      "zh": "内部智能体从鉴权 Schema Registry 或版本化 `schema.graphql` 读取定义。"
    },
    "code": "const server = new ApolloServer({\n  schema,\n  introspection: process.env.NODE_ENV !== \"production\",\n  includeStacktraceInErrorResponses: false\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "introspection",
            "v": "dev only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Fejlesztéskor engedélyezett a GraphiQL/Playground, élesben zárt.",
          "en": "Enabled in dev for GraphiQL; locked down in production.",
          "zh": "开发环境开启便于调试，生产环境默认关闭。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "stacktrace",
            "v": "disabled"
          }
        ],
        "out": [
          "Production GraphQL server hardened (introspection=off, stacks=off)"
        ],
        "explain": {
          "hu": "Elrejti a belső fájlelérési utakat a hibaválaszokból.",
          "en": "Strips internal file paths from error payloads.",
          "zh": "剥离错误响应中的内部文件路径与堆栈。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kapcsolják ki gyakran a publikus introspekciót éles GraphQL szerveren?",
        "en": "Why is unauthenticated introspection typically disabled on public production GraphQL endpoints?",
        "zh": "公网生产 GraphQL 端点为何通常关闭未鉴权自省？"
      },
      "opts": [
        {
          "hu": "Csökkenti a felderítési felületet és megakadályozza a nagy `__schema` introspekciós DoS lekérdezéseket",
          "en": "Reduces reconnaissance exposure and blocks heavy `__schema` introspection DoS queries",
          "zh": "缩小攻击面并防止恶意构造重型 `__schema` 自省 DoS 查询"
        },
        {
          "hu": "Hogy ne működjenek a Query-k",
          "en": "To stop all Queries",
          "zh": "为了禁用查询"
        },
        {
          "hu": "Mert a GraphQL nem támogatja",
          "en": "GraphQL doesn't support it",
          "zh": "GraphQL 不支持"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Párosítsd Trusted Documents-szel a maximális éles biztonságért.",
        "en": "Combine with Trusted Documents for ironclad production security.",
        "zh": "搭配 Trusted Documents 实现铜墙铁壁级生产安全。"
      }
    }
  },
  {
    "id": "batching-aliases",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Alias-robbanás és HTTP Batch korlátok",
      "en": "Alias Bomb & HTTP Batch Limits",
      "zh": "别名炸弹与 HTTP 批量查询限制"
    },
    "summary": {
      "hu": "Korlátozd az aliasok számát (`maxAliases: 15`) és a tömbösített HTTP batch kéréseket (`maxBatch: 5`).",
      "en": "Cap query aliases (`maxAliases: 15`) and HTTP batch array length (`maxBatch: 5`) against brute force.",
      "zh": "限制查询别名数量（`maxAliases: 15`）与批量请求长度（`maxBatch: 5`），抵御暴力破解。"
    },
    "agenticNote": {
      "hu": "Alias-korlát nélkül egy támadó 1 HTTP kérésben 500 `login` mutációt próbálhatna ki!",
      "en": "Without an alias limit, one HTTP POST could pack 500 aliased `login` attempts!",
      "zh": "没有别名上限时，单次 HTTP POST 就可塞入 500 个别名的 `login` 暴力尝试！"
    },
    "code": "# Blocked alias bomb:\n# mutation { a1: login(...) a2: login(...) ... a500: login(...) }\nconst armor = new EnvelopArmor({\n  maxAliases: { n: 15 },\n  maxDepth: { n: 6 },\n  maxTokens: { n: 1000 }\n});",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "maxAliases",
            "v": "15"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Legfeljebb 15 alias engedélyezett egy dokumentumban.",
          "en": "Caps total aliases per document to 15.",
          "zh": "单份文档最多允许 15 个别名。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "maxTokens",
            "v": "1000"
          }
        ],
        "out": [
          "GraphQL Armor: blocked 500-alias login brute force"
        ],
        "explain": {
          "hu": "A `maxTokens` már a lexer szintjén megállítja a megabájtos query-ket.",
          "en": "`maxTokens` rejects megabyte query payloads at the lexer stage.",
          "zh": "`maxTokens` 在词法阶段即拦截超大查询载荷。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan tudja egy támadó kijátszani a sima HTTP IP rate-limitet egy GraphQL szerveren?",
        "en": "How can an attacker bypass naive HTTP IP rate limiting against a GraphQL API?",
        "zh": "攻击者如何绕过 GraphQL 服务器上简单的 HTTP IP 限流？"
      },
      "opts": [
        {
          "hu": "Több száz aliased mutáció (`a1: login`, `a2: login`, ...) becsomagolásával egyetlen HTTP POST-ba",
          "en": "Packing hundreds of aliased mutations (`a1: login`, `a2: login`) into a single HTTP POST",
          "zh": "在单次 HTTP POST 中塞入数百个带别名的变更（`a1: login`、`a2: login`）"
        },
        {
          "hu": "CSS küldésével",
          "en": "Sending CSS",
          "zh": "发送 CSS"
        },
        {
          "hu": "Üres GET kéréssel",
          "en": "Empty GET requests",
          "zh": "空 GET 请求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "GraphQL Armor (`maxAliases`, `maxDepth`, `maxTokens`) kötelező minden publikus szerveren.",
        "en": "Always enforce `maxAliases`, `maxDepth`, and `maxTokens` via GraphQL Armor.",
        "zh": "所有公网 GraphQL 服务必配 GraphQL Armor 三件套。"
      }
    }
  }
];
