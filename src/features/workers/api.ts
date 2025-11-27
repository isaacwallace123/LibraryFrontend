import api from "@shared/lib/api";

import type { Worker } from "@features/workers/types/worker";

export async function getWorkers(): Promise<Worker[]> {
  const res = await api.get(`/v1/workers`);
  return res.data;
}

export async function getWorker(workerId: string): Promise<Worker> {
  const res = await api.get(`/v1/workers/${workerId}`);
  return res.data;
}
