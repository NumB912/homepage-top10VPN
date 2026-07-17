import { useState } from "react";

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function Button({ icon, children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={
        "inline-flex items-center gap-2 rounded-full border border-white/40 " +
        "hover:bg-violet-500 px-5 py-2 text-sm font-semibold text-white " +
        "transition-all duration-150 " +
        " hover:bg-violet-700 " +
        "active:scale-95 active:shadow-sm " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 " +
        "disabled:cursor-not-allowed disabled:opacity-50 " +
        className
      }
    >
      {icon}
      {children}
    </button>
  );
}
