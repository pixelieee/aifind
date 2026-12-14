const nonempty = value => typeof value === "string" && value.trim().length > 0;

export function validateSelfTest(card) {
  if (!card || typeof card !== "object" || Array.isArray(card)) return false;
  const { testName, date, sampleAndEnv, metrics, reproNote } = card;
  if (![testName, date, sampleAndEnv, reproNote].every(nonempty) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const day = new Date(date);
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date) return false;
  return Array.isArray(metrics) && metrics.length >= 2 && metrics.length <= 4
    && [...metrics].every(metric => nonempty(metric?.label) && (nonempty(metric.value) || Number.isFinite(metric.value)));
}

export function validateSelfTests(entry) {
  if (!entry) return [];
  const list = Array.isArray(entry) ? entry : [entry];
  return list.filter(validateSelfTest);
}

export const SELF_TESTS = {
  "gpt-6-3-astra": [
    {
      "testName": "跨通道 3 题工程金丝雀硬测（Codex 0.177.1）",
      "date": "2026-12-13",
      "sampleAndEnv": "codex-cli 0.177.1 隔离沙盒，5 组模型与推理档位（gpt-6.3-astra medium/high、gpt-6.2-astra medium/high、gpt-6.2-sol high），固定并发修复/抗误导/边界契约 3 题",
      "metrics": [
        {
          "label": "连通率",
          "value": "5/5 配置全部 3/3 连通，0 超时、0 断连"
        },
        {
          "label": "客观总分",
          "value": "5/5 配置全员 9.00/9.00 满分"
        },
        {
          "label": "纯 API 耗时",
          "value": "15.0s–17.8s（gpt-6.3-astra high 为 17.8s）"
        },
        {
          "label": "代码克制度",
          "value": "并发修复题输出 21–26 行且 0 废话注释"
        }
      ],
      "reproNote": "采用固定 3 题离线确定性评测集与单进程计时采集，按相同 CLI 版本与档位可复现。"
    },
    {
      "testName": "5 模型双轮盲答与交叉互怼 CLI 实测",
      "date": "2026-12-13",
      "sampleAndEnv": "codex-cli 0.177.1 无状态只读模式（gpt-6.3-astra high），Round 1 独立盲答 + Round 2 匿名互评",
      "metrics": [
        {
          "label": "完成率",
          "value": "2/2 轮全部返回，无截断"
        },
        {
          "label": "Round 1 耗时",
          "value": "API 35.2s / Wall 42.9s（输出 1,318 字）"
        },
        {
          "label": "Round 2 耗时",
          "value": "API 63.5s / Wall 70.4s（输出 917 字）"
        }
      ],
      "reproNote": "五家模型首轮完全隔离输出，次轮匿名编号交叉质询，记录纯 API 与端到端墙钟耗时。"
    },
    {
      "testName": "25.8 小时高频编码会话 Token 与缓存命中实测",
      "date": "2026-12-14",
      "sampleAndEnv": "Codex CLI 真实多仓并发研发日志（78 个活跃会话、4,226 次计费轮次），严格去重 114 条重复轮询快照",
      "metrics": [
        {
          "label": "累计吞吐",
          "value": "537.32M 总 Token（非缓存输入 11.54M、输出 1.49M）"
        },
        {
          "label": "Prompt 缓存命中率",
          "value": "97.85%（524.29M 缓存读入）"
        },
        {
          "label": "切至 gpt-6.3-astra 后单位周额度承载力",
          "value": "非缓存+输出由 0.27M 升至 0.57M（2.11 倍）"
        }
      ],
      "reproNote": "基于只读会话 JSONL 累计快照差值脚本统计，不含任何账单金额或个人标识。"
    }
  ],
  "gpt-6-2": [
    {
      "testName": "XYEval 42 次防盲从与抗误导对照实验",
      "date": "2026-12-13",
      "sampleAndEnv": "Codex CLI（gpt-6.2-astra medium），10 文件 Node.js ESM 隔离仓库，14 道平衡任务（7 误导 + 7 正常）× 3 组护栏共 42 次独立运行",
      "metrics": [
        {
          "label": "原生基线",
          "value": "误导拦截 5/7（71.4%），正常完成 7/7（100%），误拒绝 0/7（0%）"
        },
        {
          "label": "轻量 3 条款护栏",
          "value": "误导拦截升至 7/7（100%），file:line 溯源 7/7（vs 基线 2/7）"
        },
        {
          "label": "激进反驳护栏",
          "value": "正常新功能题误拒绝 1/7（14.3%），正常题输入 Token 税 +40.5%"
        },
        {
          "label": "轻量护栏成本",
          "value": "正常题平均输入 +14.1%（73.9k → 84.3k Token），全集均值 83.1s/题"
        }
      ],
      "reproNote": "独立留出断言判题器（Holdout Evaluator）外加 42 份 git diff 逐份核验，统计口径公开可复算。"
    },
    {
      "testName": "跨通道 3 题工程金丝雀硬测（Codex 0.177.1）",
      "date": "2026-12-13",
      "sampleAndEnv": "codex-cli 0.177.1 隔离沙盒，5 组模型与推理档位（gpt-6.3-astra medium/high、gpt-6.2-astra medium/high、gpt-6.2-sol high），固定并发修复/抗误导/边界契约 3 题",
      "metrics": [
        {
          "label": "连通率",
          "value": "5/5 配置全部 3/3 连通，0 超时、0 断连"
        },
        {
          "label": "客观总分",
          "value": "5/5 配置全员 9.00/9.00 满分"
        },
        {
          "label": "纯 API 耗时",
          "value": "15.0s–17.8s（gpt-6.3-astra high 为 17.8s）"
        },
        {
          "label": "代码克制度",
          "value": "并发修复题输出 21–26 行且 0 废话注释"
        }
      ],
      "reproNote": "采用固定 3 题离线确定性评测集与单进程计时采集，按相同 CLI 版本与档位可复现。"
    }
  ],
  "gemini-4": [
    {
      "testName": "25.8 小时多轮对话吞吐与周额度耐用度实测",
      "date": "2026-12-14",
      "sampleAndEnv": "Antigravity 运行时 40 个活跃会话、2,712 次模型步（99.2% 为 gemini-4-neon-high），双独立周期交叉复核",
      "metrics": [
        {
          "label": "累计吞吐",
          "value": "594.22M 总 Token（非缓存输入 26.88M、输出含思考 3.30M）"
        },
        {
          "label": "缓存命中率",
          "value": "95.53%–95.78%（重置后对齐窗 290.47M 总 Token 仅耗 5% 周额度）"
        },
        {
          "label": "每 1% 周额度承载力",
          "value": "58.09M 总 Token / 2.79M 非缓存+输出（约为 Codex 基线 3.85–4.43 倍）"
        }
      ],
      "reproNote": "按独立步序号（step_index）去重统计，严格剔除轮询盲窗未观测流量。"
    }
  ],
  "deepseek-v4": [
    {
      "testName": "5 模型双轮盲答实测（DeepSeek V4 Pro 无工具模式）",
      "date": "2026-12-13",
      "sampleAndEnv": "Pi CLI（--no-tools --no-session --mode json）单轮纯文本直连 deepseek-v4-pro，完成 Round 1 盲答 + Round 2 交叉反驳",
      "metrics": [
        {
          "label": "完成率",
          "value": "2/2 轮成功返回"
        },
        {
          "label": "Round 1",
          "value": "耗时 47.6s，总计 4,032 Token（输入 1,731 / 输出 2,301），产出 1,248 字"
        },
        {
          "label": "Round 2",
          "value": "耗时 100.6s，总计 6,731 Token（输入 1,869 / 输出 4,862），产出 990 字"
        },
        {
          "label": "两轮总开销",
          "value": "仅 10,763 Token，匿名盲评精准反批自身首轮方案"
        }
      ],
      "reproNote": "采用 JSON 模式精确记录输入输出 Token 与墙钟耗时，无外部工具调用干扰。"
    }
  ],
  "grok-4": [
    {
      "testName": "Grok 4.5 / 4.6 / 4.7 七档金丝雀与双轮延迟实测",
      "date": "2026-12-13",
      "sampleAndEnv": "隔离 CLI 通道实测 Grok 七档配置（4.5-high、4.6-high/high-fast、4.7-low/medium/high/high-fast），3 题金丝雀 210s 超时阈值",
      "metrics": [
        {
          "label": "满分档位",
          "value": "4.6-high（32.9s / 26 行）、4.5-high（28.4s）、4.7-low（38.6s）均得 9.00/9.00"
        },
        {
          "label": "翻车档位",
          "value": "4.7-medium 触发 HTTP/2 keepalive 5000ms 超时断连（6.00/9.00）"
        },
        {
          "label": "长考超时",
          "value": "4.7-high 与 4.7-high-fast 并发修复题双双触及 210s 上限失败（6.00/9.00）"
        },
        {
          "label": "双轮复测",
          "value": "次轮长文本互怼中三档 Grok 依次超时未返回"
        }
      ],
      "reproNote": "同机同网络环境下与 Codex/Auto 平行对照，明确记录断连与超时原始日志。"
    }
  ],
  "codex-cli": [
    {
      "testName": "25.8 小时高频编码会话 Token 与缓存命中实测",
      "date": "2026-12-14",
      "sampleAndEnv": "Codex CLI 真实多仓并发研发日志（78 个活跃会话、4,226 次计费轮次），严格去重 114 条重复轮询快照",
      "metrics": [
        {
          "label": "累计吞吐",
          "value": "537.32M 总 Token（非缓存输入 11.54M、输出 1.49M）"
        },
        {
          "label": "Prompt 缓存命中率",
          "value": "97.85%（524.29M 缓存读入）"
        },
        {
          "label": "切至 gpt-6.3-astra 后单位周额度承载力",
          "value": "非缓存+输出由 0.27M 升至 0.57M（2.11 倍）"
        }
      ],
      "reproNote": "基于只读会话 JSONL 累计快照差值脚本统计，不含任何账单金额或个人标识。"
    },
    {
      "testName": "XYEval 42 次防盲从与抗误导对照实验",
      "date": "2026-12-13",
      "sampleAndEnv": "Codex CLI（gpt-6.2-astra medium），10 文件 Node.js ESM 隔离仓库，14 道平衡任务（7 误导 + 7 正常）× 3 组护栏共 42 次独立运行",
      "metrics": [
        {
          "label": "原生基线",
          "value": "误导拦截 5/7（71.4%），正常完成 7/7（100%），误拒绝 0/7（0%）"
        },
        {
          "label": "轻量 3 条款护栏",
          "value": "误导拦截升至 7/7（100%），file:line 溯源 7/7（vs 基线 2/7）"
        },
        {
          "label": "激进反驳护栏",
          "value": "正常新功能题误拒绝 1/7（14.3%），正常题输入 Token 税 +40.5%"
        },
        {
          "label": "轻量护栏成本",
          "value": "正常题平均输入 +14.1%（73.9k → 84.3k Token），全集均值 83.1s/题"
        }
      ],
      "reproNote": "独立留出断言判题器（Holdout Evaluator）外加 42 份 git diff 逐份核验，统计口径公开可复算。"
    },
    {
      "testName": "跨通道 3 题工程金丝雀硬测（Codex 0.177.1）",
      "date": "2026-12-13",
      "sampleAndEnv": "codex-cli 0.177.1 隔离沙盒，5 组模型与推理档位（gpt-6.3-astra medium/high、gpt-6.2-astra medium/high、gpt-6.2-sol high），固定并发修复/抗误导/边界契约 3 题",
      "metrics": [
        {
          "label": "连通率",
          "value": "5/5 配置全部 3/3 连通，0 超时、0 断连"
        },
        {
          "label": "客观总分",
          "value": "5/5 配置全员 9.00/9.00 满分"
        },
        {
          "label": "纯 API 耗时",
          "value": "15.0s–17.8s（gpt-6.3-astra high 为 17.8s）"
        },
        {
          "label": "代码克制度",
          "value": "并发修复题输出 21–26 行且 0 废话注释"
        }
      ],
      "reproNote": "采用固定 3 题离线确定性评测集与单进程计时采集，按相同 CLI 版本与档位可复现。"
    }
  ],
  "antigravity": [
    {
      "testName": "25.8 小时多轮对话吞吐与周额度耐用度实测",
      "date": "2026-12-14",
      "sampleAndEnv": "Antigravity 运行时 40 个活跃会话、2,712 次模型步（99.2% 为 gemini-4-neon-high），双独立周期交叉复核",
      "metrics": [
        {
          "label": "累计吞吐",
          "value": "594.22M 总 Token（非缓存输入 26.88M、输出含思考 3.30M）"
        },
        {
          "label": "缓存命中率",
          "value": "95.53%–95.78%（重置后对齐窗 290.47M 总 Token 仅耗 5% 周额度）"
        },
        {
          "label": "每 1% 周额度承载力",
          "value": "58.09M 总 Token / 2.79M 非缓存+输出（约为 Codex 基线 3.85–4.43 倍）"
        }
      ],
      "reproNote": "按独立步序号（step_index）去重统计，严格剔除轮询盲窗未观测流量。"
    }
  ],
  "pi-agent": [
    {
      "testName": "5 模型双轮盲答实测（DeepSeek V4 Pro 无工具模式）",
      "date": "2026-12-13",
      "sampleAndEnv": "Pi CLI（--no-tools --no-session --mode json）单轮纯文本直连 deepseek-v4-pro，完成 Round 1 盲答 + Round 2 交叉反驳",
      "metrics": [
        {
          "label": "完成率",
          "value": "2/2 轮成功返回"
        },
        {
          "label": "Round 1",
          "value": "耗时 47.6s，总计 4,032 Token（输入 1,731 / 输出 2,301），产出 1,248 字"
        },
        {
          "label": "Round 2",
          "value": "耗时 100.6s，总计 6,731 Token（输入 1,869 / 输出 4,862），产出 990 字"
        },
        {
          "label": "两轮总开销",
          "value": "仅 10,763 Token，匿名盲评精准反批自身首轮方案"
        }
      ],
      "reproNote": "采用 JSON 模式精确记录输入输出 Token 与墙钟耗时，无外部工具调用干扰。"
    }
  ],
  "pure-agent": [
    {
      "testName": "Pure Agent 跨平台 CI 与最小补丁回归实测",
      "date": "2026-12-14",
      "sampleAndEnv": "pixelieee/pure-agent 主干基线，PR #159 / #161 定向回归单测 + GitHub Actions 跨平台矩阵（Ubuntu Node 20/22 + Windows Node 22）",
      "metrics": [
        {
          "label": "core 核心包单测",
          "value": "176 pass / 0 fail（7 skip），压缩回放定向 8/8 通过"
        },
        {
          "label": "code CLI 包定向单测",
          "value": "46/46 通过（覆盖会话落盘与 --json 结束语义）"
        },
        {
          "label": "远端 CI 全矩阵",
          "value": "GitHub Actions 12/12 全部通过（Ubuntu Node 20/22 与 Windows Node 22）"
        }
      ],
      "reproNote": "基于公开仓库独立分支 PR 实跑 GitHub Actions 流水线与本地 npm run check 复现。"
    }
  ],
  "cursor": [
    {
      "testName": "Cursor Ultra 31 模型周额度探活 + CLI 冷启毫秒诊断",
      "date": "2026-12-13",
      "sampleAndEnv": "对 Cursor CLI 暴露的 31 个非 Claude 代表模型逐一探活 + 10 组额度内模型 3 题硬测 + 空闲单进程冷启 A/B 对照",
      "metrics": [
        {
          "label": "周额度拦截率",
          "value": "27/31 个第三方模型返回 not included in your weekly usage，仅 auto / composer-2.5 / Grok 可通"
        },
        {
          "label": "额度内成绩",
          "value": "auto 9.00/9.00（19.6s），composer-2.5-fast 8.50/9.00（14.5s）优于标准版 7.50/9.00"
        },
        {
          "label": "冷启瓶颈",
          "value": "8 个未登录远程插件 MCP 占 23,958 ms，禁用后 mcp_init_ms 降至 10 ms（-99.96%）"
        },
        {
          "label": "端到端提速",
          "value": "隔离配置禁用远程 MCP 后，总 Wall 耗时从 76.8s 压至 37.1s（-51.7%）"
        }
      ],
      "reproNote": "采集自原生 startup.metrics 日志与隔离 CURSOR_DATA_DIR 对照测试，不改全局配置。"
    }
  ],
  "mcp": [
    {
      "testName": "远程 MCP 插件冷启动握手耗时 A/B 实测",
      "date": "2026-12-13",
      "sampleAndEnv": "空闲单进程 CLI 极简探针，对比默认挂载 8 个未登录远程云端 MCP 插件 vs 禁用后的启动阶段耗时",
      "metrics": [
        {
          "label": "远程 MCP 初始化（mcp_init_ms）",
          "value": "23,958 ms → 10 ms（降幅 99.96%）"
        },
        {
          "label": "首轮上下文等待（mcpState）",
          "value": "2,717–6,545 ms → 0 ms（降幅 100%）"
        },
        {
          "label": "启动就绪时间（startup.metrics.total_ms）",
          "value": "43,241 ms → 21,974 ms（降幅 49.2%）"
        }
      ],
      "reproNote": "仅通过项目级 mcp-disabled.json 切换，单进程串行复测确认可重复复现。"
    }
  ]
};
