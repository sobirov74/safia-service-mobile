export enum RequestStatus {
  new,
  accepted,
  to_change,
  done,
  denied,
  postponed,
  done_waiting,
  reopened,
  rejected_waiting,
}

export const enableConfirm: Record<number, RequestStatus> = {
  [RequestStatus.rejected_waiting]: RequestStatus.denied,
  [RequestStatus.done_waiting]: RequestStatus.done,
};

export const RequestStatusColors: Record<RequestStatus, string> = {
  [RequestStatus.new]: "#3B82F6", // blue
  [RequestStatus.accepted]: "#22C55E", // green
  [RequestStatus.to_change]: "#F59E0B", // amber
  [RequestStatus.done]: "#10B981", // emerald
  [RequestStatus.denied]: "#EF4444", // red
  [RequestStatus.postponed]: "#8B5CF6", // violet
  [RequestStatus.done_waiting]: "#06B6D4", // cyan
  [RequestStatus.reopened]: "#F97316", // orange
  [RequestStatus.rejected_waiting]: "#EC4899", // pink
};
