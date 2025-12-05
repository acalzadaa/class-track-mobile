// Create and export in one go
export const AssignmentStatus = {
  SCHEDULED: "scheduled",
  READY: "ready",
  STARTED: "started",
  FINISHED: "finished",
} as const;

// Export type separately with a different name
export type AssignmentStatusType =
  (typeof AssignmentStatus)[keyof typeof AssignmentStatus];

export interface Assignment {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  date: string;
  status: AssignmentStatusType;
}
