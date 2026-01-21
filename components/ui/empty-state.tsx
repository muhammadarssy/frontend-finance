import { ReactNode } from "react";
import { Button } from "./button";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  icon?: ReactNode;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: EmptyStateProps) {
  return (
    <div className="text-center py-16">
      {icon && <div className="mb-4 flex justify-center">{icon}</div>}
      <p className="text-base text-text-secondary mb-2">{title}</p>
      {description && (
        <p className="text-sm text-text-muted mb-6">{description}</p>
      )}
      {action && (
        <Button onClick={action.onClick}>{action.label}</Button>
      )}
    </div>
  );
}
