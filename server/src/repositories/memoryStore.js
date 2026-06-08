import { randomUUID } from "crypto";

export const memory = {
  users: [],
  projects: [],
  reports: [],
  agentRuns: [],
  boardroomSessions: []
};

export function id() {
  return randomUUID();
}

export function nowIso() {
  return new Date().toISOString();
}
