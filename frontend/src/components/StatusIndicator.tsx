import { Activity, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";

export type ApiStatus = "checking" | "online" | "offline";

interface StatusIndicatorProps {
  status: ApiStatus;
}

const statusCopy: Record<ApiStatus, string> = {
  checking: "Checking API",
  online: "API operational",
  offline: "API unavailable",
};

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const Icon =
    status === "checking"
      ? LoaderCircle
      : status === "online"
        ? CircleCheck
        : CircleAlert;

  return (
    <span
      className={`status-pill status-${status}`}
      role="status"
      aria-live="polite"
    >
      <Icon aria-hidden="true" size={15} />
      {statusCopy[status]}
    </span>
  );
}

export function ResearchMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <Activity size={19} strokeWidth={2.2} />
    </span>
  );
}
