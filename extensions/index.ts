import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";
import { createTask, updateTask, remaining } from "../core/task.mjs";

export default function (pi: ExtensionAPI) {
  let task: ReturnType<typeof createTask> | null = null;
  const render = (ctx: any) => {
    if (!ctx.hasUI) return;
    ctx.ui.setWidget("peh", task ? [
      "PEH: " + task.goal,
      ...task.items.map(x => "[" + x.status + "] " + x.id + ". " + x.text),
    ] : undefined);
  };
  const result = () => ({ content: [{ type: "text" as const, text: JSON.stringify(task) }], details: {} });
  pi.on("session_start", async (_event, ctx) => { task = null; render(ctx); });
  pi.on("before_agent_start", async (event) => ({
    systemPrompt: event.systemPrompt + "\n\n# PEH\n단순 질문은 바로 답한다. 복합 업무는 관련 규칙/문서/코드 탐색, 요구사항/범위/완료 조건 파악 후 peh_plan으로 TODO를 등록한다. 기존 업무는 peh_status로 확인하고 필요한 경우에만 계획을 갱신한다. 구현 중 peh_update로 상태를 기록한다. 검증되지 않은 작업은 완료로 표시하지 않는다. 위험한 운영 작업은 사용자 승인 범위를 지킨다."
  }));
  pi.registerTool({
    name: "peh_plan", label: "PEH Plan", description: "복합 업무의 목표 및 TODO 등록. 기존 미완료 계획이 있으면 교체하지 않는다.",
    parameters: Type.Object({ goal: Type.String(), items: Type.Array(Type.String()) }),
    async execute(_id, params, _signal, _onUpdate, ctx) {
      if (remaining(task)) throw new Error("미완료 계획 존재: 기존 계획을 확인하고 진행하세요.");
      task = createTask(params.goal, params.items); render(ctx); return result();
    }
  });
  pi.registerTool({
    name: "peh_status", label: "PEH Status", description: "현재 업무 계획 조회",
    parameters: Type.Object({}),
    async execute() { return result(); }
  });
  pi.registerTool({
    name: "peh_update", label: "PEH Update", description: "TODO 상태 변경. 실제 검증 결과에 따라 완료 표시.",
    parameters: Type.Object({ id: Type.Integer(), status: Type.Union([Type.Literal("pending"), Type.Literal("in_progress"), Type.Literal("completed"), Type.Literal("blocked")]) }),
    async execute(_id, params, _signal, _onUpdate, ctx) {
      task = updateTask(task, params.id, params.status); render(ctx); return result();
    }
  });
  pi.on("agent_end", async (_event, ctx) => {
    if (ctx.hasUI && remaining(task)) ctx.ui.notify("PEH: 미완료 TODO " + remaining(task) + "개", "warning");
  });
}
