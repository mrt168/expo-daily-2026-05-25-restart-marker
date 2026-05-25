import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task, InterruptLog } from "../types";

const KEY_TASKS = "rm:tasks";
const KEY_LOGS = "rm:logs";
const KEY_BOOTSTRAPPED = "rm:bootstrapped";

export async function loadTasks(): Promise<Task[] | null> {
  const raw = await AsyncStorage.getItem(KEY_TASKS);
  return raw ? (JSON.parse(raw) as Task[]) : null;
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(KEY_TASKS, JSON.stringify(tasks));
}

export async function loadLogs(): Promise<InterruptLog[] | null> {
  const raw = await AsyncStorage.getItem(KEY_LOGS);
  return raw ? (JSON.parse(raw) as InterruptLog[]) : null;
}

export async function saveLogs(logs: InterruptLog[]): Promise<void> {
  await AsyncStorage.setItem(KEY_LOGS, JSON.stringify(logs));
}

export async function isBootstrapped(): Promise<boolean> {
  return (await AsyncStorage.getItem(KEY_BOOTSTRAPPED)) === "1";
}

export async function markBootstrapped(): Promise<void> {
  await AsyncStorage.setItem(KEY_BOOTSTRAPPED, "1");
}
