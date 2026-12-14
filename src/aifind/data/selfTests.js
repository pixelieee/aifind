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

const codexRun = {
  date: "2026-12-13",
  sampleAndEnv: "codex-cli 0.177.1，含 GPT-6.3 Astra 与 GPT-6.2 Astra / Sol 的五组配置。",
  reproNote: "逐档运行同一组金丝雀题，单独记录 API 耗时。区间覆盖全部五档，未单列各型号用时。",
};

export const SELF_TESTS = {
  "gpt-6-3-astra": {
    ...codexRun,
    testName: "Astra 系列 · 并发修复",
    metrics: [
      { label: "GPT-6.3 Astra", value: "9 / 9", detail: "五档均满分" },
      { label: "修复代码", value: "21–26 行", detail: "五档范围" },
      { label: "纯 API 耗时", value: "15.0–17.8 秒", detail: "五档范围" },
    ],
  },
  "codex-cli": {
    ...codexRun,
    testName: "Codex CLI · 五档金丝雀",
    metrics: [
      { label: "满分配置", value: "5 / 5", detail: "每档 9 分" },
      { label: "断连", value: "0 次" },
      { label: "纯 API 耗时", value: "15.0–17.8 秒" },
    ],
  },
  "cursor-ultra": {
    testName: "Cursor Ultra · 周额度探活",
    date: "2026-12-13",
    sampleAndEnv: "Ultra 订阅，探活 31 个非 Claude 模型，对可用档位运行金丝雀题。",
    metrics: [
      { label: "周额度拦截", value: "27 / 31" },
      { label: "Auto", value: "9 / 9", detail: "API 均值 19.6 秒" },
      { label: "Composer 2.5 Fast", value: "8.5 / 9", detail: "14.5 秒" },
      { label: "Composer 2.5", value: "7.5 / 9", detail: "并发修复题失分" },
    ],
    reproNote: "先记录各模型的额度响应，再对可用档位计分。拦截数只反映当次订阅的剩余额度。",
  },
  "xai-grok-4-series": {
    testName: "Grok · 推理档位对照",
    date: "2026-12-13",
    sampleAndEnv: "Cursor 通道，Grok 4.5、4.6、4.7 七档金丝雀测试，以下列出其中四档。",
    metrics: [
      { label: "4.5 High", value: "9 / 9", detail: "28.4 秒" },
      { label: "4.6 High", value: "9 / 9", detail: "32.9 秒" },
      { label: "4.7 Low", value: "9 / 9", detail: "38.6 秒" },
      { label: "4.7 High", value: "6 / 9", detail: "并发题 210 秒超时" },
    ],
    reproNote: "在各档运行同组题，分别记录完成时间、断连和超时。4.7 Medium 出现 HTTP/2 保活超时。",
  },
  "mcp-protocol-ecosystem": {
    testName: "远程 MCP · CLI 冷启动对照",
    date: "2026-12-13",
    sampleAndEnv: "Cursor CLI，8 个未登录的远程插件，比较默认启用与全部禁用两次冷启动。",
    metrics: [
      { label: "启用时探测", value: "23,958 ms" },
      { label: "禁用后探测", value: "10 ms" },
      { label: "总启动耗时降幅", value: "49.2%", detail: "包含探测以外的启动步骤" },
    ],
    reproNote: "切换同一组插件后分别冷启动，分开记录远程探测耗时与进程启动总耗时。",
  },
};
