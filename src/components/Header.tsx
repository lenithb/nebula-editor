import { useCallback, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { downloadFile } from "../utils/download";
import nebulaLogo from "../assets/logos/nebula.png";
import { t } from "../i18n";

type RunStatus = "idle" | "running" | "success" | "error";

interface HeaderProps {
  code: string;
  onRun: () => void;
  runStatus: RunStatus;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function Header({
  code,
  onRun,
  runStatus,
  sidebarOpen,
  onToggleSidebar,
}: HeaderProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied">("idle");
  const [toastVisible, setToastVisible] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
      setToastVisible(true);
      setTimeout(() => setCopyState("idle"), 1500);
    } catch {}
  }, [code]);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = setTimeout(() => setToastVisible(false), 2000);
    return () => clearTimeout(timer);
  }, [toastVisible]);

  const handleDownload = useCallback(() => {
    downloadFile(code, "project.js");
  }, [code]);

  const statusLabel =
    runStatus === "running"
      ? t.status.running
      : runStatus === "success"
        ? t.status.executed
        : runStatus === "error"
          ? t.status.error
          : t.status.ready;

  const statusDotClass =
    runStatus === "running"
      ? "running"
      : runStatus === "error"
        ? "error"
        : runStatus === "success"
          ? ""
          : "idle";

  return (
    <header className="header">
      <div className="header-brand">
        <button
          className={`sidebar-toggle ${sidebarOpen ? "active" : ""}`}
          onClick={onToggleSidebar}
          aria-label={t.toggleExplorer}
          aria-pressed={sidebarOpen}
          data-tooltip={t.toggleExplorer}
        >
          <SidebarIcon />
        </button>
        <img className="header-logo" src={nebulaLogo} alt="" />
        <div className="header-product">
          <span className="header-title">Nebula</span>
          <span className="header-separator">/</span>
          <span className="header-file">project.js</span>
        </div>
      </div>

      <div className="header-center">
        <div className={`status-bar ${statusDotClass}`}>
          <div className={`status-dot ${statusDotClass}`} />
          <span className="status-text">{statusLabel}</span>
          <span className="autosave-label">{t.savedLocally}</span>
        </div>
      </div>

      <div className="header-actions">
        <button
          className={`btn btn-ghost btn-icon ${copyState === "copied" ? "btn-copy-flash" : ""}`}
          onClick={handleCopy}
          aria-label={t.copyCodeAria}
          data-tooltip={t.copyCode}
        >
          {copyState === "copied" ? <CheckIcon /> : <CopyIcon />}
        </button>

        <button
          className="btn btn-ghost btn-icon"
          onClick={handleDownload}
          aria-label={t.downloadProject}
          data-tooltip={t.downloadProjectJs}
        >
          <DownloadIcon />
        </button>

        <a
          className="btn btn-ghost btn-icon"
          href="https://github.com/lenithb/nebula-editor"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.viewOnGithub}
          data-tooltip={t.viewOnGithub}
        >
          <GitHubIcon />
        </a>

        <div className="header-divider" />

        <button
          className={`btn btn-run ${runStatus === "running" ? "running" : ""}`}
          onClick={onRun}
          aria-label={t.runCodeAria}
        >
          {runStatus === "running" ? <SpinnerIcon /> : <PlayIcon />}
          <span>{runStatus === "running" ? t.status.running : t.run}</span>
          <span className="kbd">Ctrl ↵</span>
        </button>
      </div>

      {toastVisible &&
        createPortal(
          <div className="toast-success" aria-live="polite">
            <CheckIcon />
            <span>{t.copied}</span>
          </div>,
          document.body,
        )}
    </header>
  );
}

function PlayIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
      <path d="M2 1.5L10 6L2 10.5V1.5Z" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      style={{ animation: "spin 0.7s linear infinite" }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <circle cx="6" cy="6" r="4.5" strokeOpacity="0.2" />
      <path d="M6 1.5A4.5 4.5 0 0 1 10.5 6" strokeLinecap="round" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4.5" y="4.5" width="7" height="8" rx="1" />
      <path d="M2 9V2.5A1 1 0 0 1 3 1.5H9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      stroke="var(--success)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 7L5.5 10L11.5 4" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 1v8M4 6.5L7 9.5L10 6.5" />
      <path d="M1.5 11h11" />
    </svg>
  );
}

function SidebarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1.5" y="2" width="13" height="12" rx="2" />
      <path d="M5.5 2v12" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}
