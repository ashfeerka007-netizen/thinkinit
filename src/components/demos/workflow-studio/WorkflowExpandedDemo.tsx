import React, { useMemo, useState } from 'react';
import { Play, CheckCircle2, UserCheck } from 'lucide-react';
import { SoftwareDemoFrame } from '@/components/demos/shared/SoftwareDemoFrame';
import { StatusIndicator } from '@/components/demos/shared/DashboardMetric';
import {
  INITIAL_WORKFLOW_TASKS,
  SAMPLE_OWNERS,
  WORKFLOW_STAGES,
  getNextWorkflowStage,
  type WorkflowTask,
} from '@/components/demos/workflow-studio/workflowEngine';

export const WorkflowExpandedDemo: React.FC = () => {
  const [tasks, setTasks] = useState<WorkflowTask[]>(() =>
    INITIAL_WORKFLOW_TASKS.map((t) => ({ ...t, history: [...t.history] })),
  );
  const [selectedId, setSelectedId] = useState(INITIAL_WORKFLOW_TASKS[0]!.id);

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedId) ?? tasks[0]!,
    [tasks, selectedId],
  );

  const currentIdx = WORKFLOW_STAGES.indexOf(selectedTask.stage);
  const nextStage = getNextWorkflowStage(selectedTask.stage);

  const handleReset = () => {
    setTasks(INITIAL_WORKFLOW_TASKS.map((t) => ({ ...t, history: [...t.history] })));
    setSelectedId(INITIAL_WORKFLOW_TASKS[0]!.id);
  };

  const assignOwner = (owner: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === selectedTask.id
          ? { ...t, owner, history: [...t.history, `Owner updated to ${owner}`] }
          : t,
      ),
    );
  };

  const advanceStage = () => {
    if (!nextStage) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === selectedTask.id
          ? {
              ...t,
              stage: nextStage,
              history: [...t.history, `Stage advanced to ${nextStage} by ${t.owner}`],
            }
          : t,
      ),
    );
  };

  return (
    <SoftwareDemoFrame
      title="ThinkinIT Workflow Studio — Concept Demo"
      subtitle="Custom Business Process Automation & Approval Routing"
      onReset={handleReset}
    >
      <div className="p-4 sm:p-5 bg-white space-y-5">
        {/* Workflow Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {tasks.map((task) => {
            const active = task.id === selectedTask.id;
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => setSelectedId(task.id)}
                className={`text-left rounded-lg border p-3 cursor-pointer transition-colors ${
                  active
                    ? 'border-brand-violet bg-[#F4F2FB]'
                    : 'border-border-corporate bg-white hover:bg-[#F9F8FD]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-brand-violet">
                    {task.workflowName}
                  </span>
                  <StatusIndicator
                    label={task.stage}
                    tone={task.stage === 'Completion' ? 'success' : 'neutral'}
                  />
                </div>
                <div className="mt-1 text-xs font-semibold text-graphite truncate">
                  {task.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* 5-Stage Pipeline */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const done = idx <= currentIdx;
            const current = idx === currentIdx;
            return (
              <div
                key={stage}
                className={`rounded-lg border p-3 transition-colors ${
                  current
                    ? 'border-brand-violet bg-[#F4F2FB]'
                    : done
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-border-corporate bg-[#F9F8FD]'
                }`}
              >
                <div className="text-[10px] font-semibold text-muted-text">
                  Stage 0{idx + 1}
                </div>
                <div className="text-xs font-bold text-graphite mt-0.5">{stage}</div>
              </div>
            );
          })}
        </div>

        {/* Active Task Controls & History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rounded-lg border border-border-corporate bg-[#F9F8FD] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold text-muted-text">
                  {selectedTask.id} · {selectedTask.department}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-graphite">
                  {selectedTask.title}
                </h3>
              </div>
              <StatusIndicator
                label={selectedTask.stage}
                tone={selectedTask.stage === 'Completion' ? 'success' : 'violet'}
              />
            </div>

            <p className="text-xs text-secondary-text leading-relaxed">
              {selectedTask.notes}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-corporate">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-brand-violet" aria-hidden="true" />
                <label className="text-xs font-medium text-graphite" htmlFor="wf-owner">
                  Owner:
                </label>
                <select
                  id="wf-owner"
                  value={selectedTask.owner}
                  onChange={(e) => assignOwner(e.target.value)}
                  className="rounded border border-border-corporate bg-white px-2.5 py-1 text-xs text-graphite"
                >
                  {SAMPLE_OWNERS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              {nextStage ? (
                <button
                  type="button"
                  onClick={advanceStage}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Advance to {nextStage}</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#027A48]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Workflow Completed
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border-corporate bg-white p-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-text">
              Activity Log
            </h4>
            <ul className="space-y-2 text-xs text-secondary-text">
              {selectedTask.history.map((entry, idx) => (
                <li key={`${selectedTask.id}-h-${idx}`} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-violet mt-1.5 shrink-0" />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SoftwareDemoFrame>
  );
};
