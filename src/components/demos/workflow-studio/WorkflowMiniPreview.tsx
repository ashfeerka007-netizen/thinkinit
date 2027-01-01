import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Play } from 'lucide-react';
import {
  INITIAL_WORKFLOW_TASKS,
  WORKFLOW_STAGES,
  getNextWorkflowStage,
} from '@/components/demos/workflow-studio/workflowEngine';
import { StatusIndicator } from '@/components/demos/shared/DashboardMetric';

export const WorkflowMiniPreview: React.FC = () => {
  const [task, setTask] = useState(INITIAL_WORKFLOW_TASKS[0]!);
  const currentIdx = WORKFLOW_STAGES.indexOf(task.stage);
  const nextStage = getNextWorkflowStage(task.stage);

  const handleAdvance = () => {
    if (!nextStage) {
      setTask(INITIAL_WORKFLOW_TASKS[0]!);
      return;
    }
    setTask((prev) => ({
      ...prev,
      stage: nextStage,
    }));
  };

  return (
    <div className="rounded-xl border border-border-corporate bg-white shadow-[0_10px_30px_-14px_rgba(12,22,56,0.12)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#F9F8FD] border-b border-border-corporate">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-graphite">
            ThinkinIT Workflow Studio
          </span>
          <StatusIndicator label={task.workflowName} tone="violet" />
        </div>

        <a
          href="/demos/custom-software/"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-[11px] font-medium transition-colors"
        >
          <span>Try Workflow Demo</span>
          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>

      <div className="p-3.5 sm:p-4 space-y-3.5 bg-[#F9F8FD]/50">
        {/* 5-Stage Pipeline */}
        <div className="grid grid-cols-5 gap-1.5">
          {WORKFLOW_STAGES.map((stageName, idx) => {
            const done = idx <= currentIdx;
            const active = idx === currentIdx;
            return (
              <div
                key={stageName}
                className={`rounded-md border p-2 text-center transition-colors ${
                  active
                    ? 'border-brand-violet bg-brand-mist'
                    : done
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-border-corporate bg-white'
                }`}
              >
                <div className="text-[9px] font-semibold text-muted-text">
                  0{idx + 1}
                </div>
                <div className="text-[10px] font-semibold text-graphite truncate mt-0.5">
                  {stageName}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Sample Task */}
        <div className="rounded-lg border border-border-corporate bg-white p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-graphite truncate">
              {task.id} · {task.title}
            </div>
            <div className="text-[11px] text-muted-text mt-0.5">
              Owner: <strong className="text-graphite">{task.owner}</strong> · Stage:{' '}
              <strong className="text-brand-violet">{task.stage}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdvance}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-[11px] font-medium transition-colors cursor-pointer shrink-0"
          >
            {nextStage ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>Advance to {nextStage}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                <span>Reset Sample</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
