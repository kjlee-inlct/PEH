// 업무 상태는 현재 Extension 인스턴스에서만 유지한다.
export function createTask(goal, items) {
  if (typeof goal !== "string" || !goal.trim()) throw new Error("목표 필요");
  if (!Array.isArray(items) || !items.length || items.length > 30 ||
      items.some(x => typeof x !== "string" || !x.trim())) throw new Error("TODO 1~30개 필요");
  return { goal: goal.trim(), items: items.map((text, i) => ({ id: i + 1, text: text.trim(), status: "pending" })) };
}
export function updateTask(task, id, status) {
  if (!task || !["pending", "in_progress", "completed", "blocked"].includes(status)) throw new Error("잘못된 상태");
  if (!task.items.some(x => x.id === id)) throw new Error("존재하지 않는 TODO");
  return { ...task, items: task.items.map(x => x.id === id ? { ...x, status } : x) };
}
export function remaining(task) {
  return task ? task.items.filter(x => x.status !== "completed").length : 0;
}
