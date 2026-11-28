import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, WifiOff } from 'lucide-react';

export default function StatusBadge({ status, size = "md" }) {
  const normStatus = (status || "").toUpperCase();

  if (normStatus === 'NORMAL' || normStatus === 'SAFE' || normStatus === 'CLEAR') {
    return (
      <span className={`badge badge-normal badge-${size}`}>
        <CheckCircle2 size={13} />
        {status}
      </span>
    );
  }

  if (normStatus === 'NEARLY_FULL' || normStatus === 'WARNING' || normStatus === 'MODERATE') {
    return (
      <span className={`badge badge-warning badge-${size}`}>
        <AlertTriangle size={13} />
        {status === 'NEARLY_FULL' ? 'Nearly Full' : status}
      </span>
    );
  }

  if (normStatus === 'CRITICAL' || normStatus === 'BLOCKED' || normStatus === 'ELEVATED') {
    return (
      <span className={`badge badge-critical badge-${size}`}>
        <AlertCircle size={13} />
        {status}
      </span>
    );
  }

  return (
    <span className={`badge badge-offline badge-${size}`}>
      <WifiOff size={13} />
      {status || 'Offline'}
    </span>
  );
}
