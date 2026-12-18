import React from "react";
import * as Icons from "lucide-react";
import { useRelease } from "../hooks/useRelease.js";
import InstallSteps from "./InstallSteps.jsx";

function Icon({ name, size = 24 }) {
  const Cmp = Icons[name] || Icons.Smartphone;
  return <Cmp size={size} />;
}

const BADGES = ["No ads", "No accounts", "No tracking"];

/** Home page ("App cards"): a short welcome, one card per app, install steps once at the bottom. */
export default function HomePage({ apps }) {
  return (
    <div>
      <header style={{ marginBottom: 34 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(30px, 5vw, 46px)",
            fontWeight: 700,
            lineHeight: 1.1,
            margin: "0 0 12px",
            maxWidth: "18ch",
          }}
        >
          Free Android apps by Parimal Hodar
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6, margin: "0 0 16px", maxWidth: "52ch" }}>
          Simple, useful apps for every day. Download the APK straight from here.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {BADGES.map((b) => (
            <span
              key={b}
              style={{
                fontSize: 12.5,
                color: "var(--muted)",
                border: "1px solid var(--hairline)",
                borderRadius: 99,
                padding: "5px 12px",
              }}
            >
              {b}
            </span>
          ))}
        </div>
      </header>

      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginBottom: 14,
        }}
      >
        {apps.length} {apps.length === 1 ? "app" : "apps"}
      </div>

      <div className="home-cards">
        {apps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>

      <InstallSteps />

      <style>{`
        .home-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        @media (max-width: 980px) { .home-cards { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .home-cards { grid-template-columns: 1fr; } }
        .card-details:hover { background: var(--panel-raised) !important; }
      `}</style>
    </div>
  );
}

function AppCard({ app }) {
  const { status, data } = useRelease(app);
  const meta = [
    status !== "loading" && data.versionName !== "?" ? `v${data.versionName}` : null,
    status !== "loading" && data.sizeMb ? `${data.sizeMb} MB` : null,
    status !== "loading" && data.minSdk ? data.minSdk : null,
  ].filter(Boolean);

  return (
    <div
      style={{
        background: "var(--panel)",
        border: "1px solid var(--hairline)",
        borderRadius: 18,
        padding: 18,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* icon + name open the app's own page */}
      <a href={`/${app.id}`} style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none", color: "inherit" }}>
        <span
          style={{
            width: 56,
            height: 56,
            flexShrink: 0,
            borderRadius: 15,
            background: `linear-gradient(155deg, ${app.accent}, ${app.accent2})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#201530",
          }}
        >
          <Icon name={app.icon} size={26} />
        </span>
        <span>
          <span style={{ display: "block", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20 }}>{app.name}</span>
          <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--muted)", marginTop: 3, minHeight: 15 }}>
            {status === "loading" ? "…" : meta.join(" · ")}
          </span>
        </span>
      </a>

      <p style={{ color: "var(--muted)", fontSize: 14.5, lineHeight: 1.5, margin: "14px 0 16px", flex: 1 }}>{app.tagline}</p>

      <div style={{ display: "flex", gap: 10 }}>
        {/* the download only starts when this button is tapped */}
        <a
          href={data?.apkUrl || app.fallbackApkUrl}
          download
          style={{
            flex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            background: `linear-gradient(155deg, ${app.accent}, ${app.accent2})`,
            color: "#201530",
            fontWeight: 700,
            fontSize: 14,
            padding: "11px 12px",
            borderRadius: 11,
            textDecoration: "none",
          }}
        >
          <Icons.Download size={16} /> Download
        </a>
        <a
          href={`/${app.id}`}
          className="card-details"
          style={{
            flex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
            border: "1px solid var(--hairline)",
            background: "transparent",
            color: "var(--text)",
            fontWeight: 600,
            fontSize: 14,
            padding: "11px 12px",
            borderRadius: 11,
            textDecoration: "none",
          }}
        >
          Details <Icons.ChevronRight size={16} />
        </a>
      </div>
    </div>
  );
}
