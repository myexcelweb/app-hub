import React, { useEffect, useState } from "react";
import { Github, ArrowUpRight, Layers } from "lucide-react";
import { APPS } from "./apps.config.js";
import AppDock from "./components/AppDock.jsx";
import ReleaseDetail from "./components/ReleaseDetail.jsx";

// The app a link points to: /tallyroll, or the older ?app=tallyroll form. null = no (known) app in the link.
function idFromUrl() {
  const url = new URL(window.location.href);
  const wanted = (url.searchParams.get("app") || url.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
  return APPS.find((a) => a.id.toLowerCase() === wanted)?.id ?? null;
}
// Opened from an app's own link (e.g. shared from inside TallyRoll): show only that app, no list of the others.
// The plain address (app-store-hp.netlify.app) still shows the whole library.
const LINKED_ID = idFromUrl();

export default function App() {
  const single = LINKED_ID !== null;
  const [activeId, setActiveId] = useState(LINKED_ID ?? APPS[0]?.id);
  const activeApp = APPS.find((a) => a.id === activeId) || APPS[0];

  useEffect(() => {
    if (!activeApp) return;
    // One-app page: tidy ?app=x into /x. Library page: keep the plain address, so it stays the full library.
    const path = single ? `/${activeApp.id}` : "/";
    if (window.location.pathname !== path || window.location.search) window.history.replaceState(null, "", path + window.location.hash);
    document.title = single ? `${activeApp.name} — Download for Android` : "App Library — Parimal Hodar";
  }, [activeApp, single]);

  return (
    <div style={{ minHeight: "100vh" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "28px 24px 80px" }}>
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 0 40px",
          }}
        >
          {/* "App Library" always leads to the full library (all apps), also from a one-app page like /tallyroll */}
          <a
            href="/"
            title="See all apps"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 19,
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: "linear-gradient(155deg, #F5B942, #FF6F59)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#201530",
              }}
            >
              <Layers size={16} />
            </span>
            App Library
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "var(--muted)",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            <Github size={15} /> Source <ArrowUpRight size={13} />
          </a>
        </nav>

        <div
          className="app-layout"
          style={{
            display: "grid",
            gridTemplateColumns: single ? "minmax(0, 760px)" : "260px 1fr",
            justifyContent: single ? "center" : undefined,
            gap: 40,
            alignItems: "start",
          }}
        >
          {!single && <AppDock apps={APPS} activeId={activeApp?.id} onSelect={setActiveId} />}
          {activeApp ? (
            <ReleaseDetail app={activeApp} />
          ) : (
            <div style={{ color: "var(--muted)" }}>
              Add an app to src/apps.config.js to get started.
            </div>
          )}
        </div>

        <footer
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: "1px solid var(--hairline)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 13,
            color: "var(--muted)",
          }}
        >
          <span>App Library · built for Android</span>
          <span>No accounts required · no ads · no tracking</span>
        </footer>
      </div>

      <style>{`
        @media (max-width: 780px) {
          .app-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
