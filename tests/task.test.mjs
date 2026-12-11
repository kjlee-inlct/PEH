import test from "node:test";
import assert from "node:assert/strict";
import { createTask, updateTask, remaining } from "../core/task.mjs";
test("계획 생성", () => { const t = createTask("목표", ["분석", "검증"]); assert.equal(remaining(t), 2); assert.equal(t.items[0].id, 1); });
test("완료 및 원본 보존", () => { const t = createTask("목표", ["분석"]); const u = updateTask(t, 1, "completed"); assert.equal(remaining(u), 0); assert.equal(remaining(t), 1); });
test("차단 상태는 미완료", () => { assert.equal(remaining(updateTask(createTask("목표", ["검증"]), 1, "blocked")), 1); });
test("잘못된 입력 거부", () => { assert.throws(() => createTask("", ["분석"])); assert.throws(() => createTask("목표", [])); assert.throws(() => updateTask(createTask("목표", ["분석"]), 2, "completed")); });
