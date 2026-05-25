import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Task, InterruptLog, InterruptReason } from "../types";
import {
  loadTasks,
  loadLogs,
  saveTasks,
  saveLogs,
  isBootstrapped,
  markBootstrapped,
} from "../utils/storage";
import { SEED_TASKS, SEED_LOGS } from "../data/seed";

interface AppContextValue {
  tasks: Task[];
  logs: InterruptLog[];
  ready: boolean;
  addTask: (title: string) => Promise<Task>;
  addInterruptLog: (input: {
    taskId: string;
    memo: string;
    nextStep: string;
    reason: InterruptReason;
  }) => Promise<InterruptLog>;
  markResumed: (logId: string) => Promise<void>;
  resetWithSeed: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [logs, setLogs] = useState<InterruptLog[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const bootstrapped = await isBootstrapped();
        if (!bootstrapped) {
          // Grill TOP3: シードプリロード
          await saveTasks(SEED_TASKS);
          await saveLogs(SEED_LOGS);
          await markBootstrapped();
          setTasks(SEED_TASKS);
          setLogs(SEED_LOGS);
        } else {
          const t = (await loadTasks()) || SEED_TASKS;
          const l = (await loadLogs()) || SEED_LOGS;
          setTasks(t);
          setLogs(l);
        }
      } catch (e) {
        // フォールバック：シードのみ
        setTasks(SEED_TASKS);
        setLogs(SEED_LOGS);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const addTask = useCallback(async (title: string) => {
    const task: Task = {
      id: `task-${Date.now()}`,
      title,
      createdAt: new Date().toISOString(),
    };
    const next = [task, ...tasks];
    setTasks(next);
    await saveTasks(next);
    return task;
  }, [tasks]);

  const addInterruptLog = useCallback(
    async (input: {
      taskId: string;
      memo: string;
      nextStep: string;
      reason: InterruptReason;
    }) => {
      const log: InterruptLog = {
        id: `log-${Date.now()}`,
        taskId: input.taskId,
        interruptedAt: new Date().toISOString(),
        memo: input.memo,
        nextStep: input.nextStep,
        reason: input.reason,
      };
      const next = [log, ...logs];
      setLogs(next);
      await saveLogs(next);
      return log;
    },
    [logs]
  );

  const markResumed = useCallback(
    async (logId: string) => {
      const next = logs.map((l) =>
        l.id === logId && !l.resumedAt ? { ...l, resumedAt: new Date().toISOString() } : l
      );
      setLogs(next);
      await saveLogs(next);
    },
    [logs]
  );

  const resetWithSeed = useCallback(async () => {
    await saveTasks(SEED_TASKS);
    await saveLogs(SEED_LOGS);
    setTasks(SEED_TASKS);
    setLogs(SEED_LOGS);
  }, []);

  return (
    <AppContext.Provider
      value={{ tasks, logs, ready, addTask, addInterruptLog, markResumed, resetWithSeed }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
