import { LoaderCircle } from "lucide-react";
import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { createBrowserRouter, Link, Navigate } from "react-router";
import { Backdrop } from "../components/glass/Backdrop";
import Landing from "../pages/landing/Landing";

const AppShell = lazy(() => import("../pages/app/AppShell"));
const HomePage = lazy(() => import("../pages/app/home/HomePage"));
const AssistantPage = lazy(() => import("../pages/app/AssistantPage"));

function Splash() {
  return (
    <>
      <Backdrop />
      <p className="flex min-h-dvh items-center justify-center gap-2 t-caption text-ink-80" role="status">
        <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> Loading…
      </p>
    </>
  );
}

function Page({ children }: { children: ReactNode }) {
  return <Suspense fallback={<Splash />}>{children}</Suspense>;
}

function Titled({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return <>{children}</>;
}

function FullPageNote({ eyebrow, title, message, children }: { eyebrow: string; title: string; message: string; children: ReactNode }) {
  return (
    <Titled title={`${title} · PROCASTO`}>
      <Backdrop />
      <main className="flex min-h-dvh items-center justify-center px-4">
        <div className="glass w-full max-w-[440px] rounded-xl p-8 text-center">
          <p className="t-eyebrow text-ink-48">{eyebrow}</p>
          <h1 className="t-display mt-2">{title}</h1>
          <p className="t-caption mt-2 text-ink-80">{message}</p>
          <div className="mt-6 flex justify-center gap-2">{children}</div>
        </div>
      </main>
    </Titled>
  );
}

function NotFound() {
  return (
    <FullPageNote eyebrow="404" title="Nothing here" message="That page doesn't exist, or it moved.">
      <Link to="/" className="btn-pill">Home</Link>
      <Link to="/demo" className="btn-pill-ghost">Try the demo</Link>
    </FullPageNote>
  );
}

/** Also catches a page that fails to download, e.g. an old tab after the site was updated. */
function Trouble({ title = "Something went wrong", message = "This page didn't load. Reloading usually fixes it." }) {
  return (
    <FullPageNote eyebrow="Sorry" title={title} message={message}>
      <button type="button" className="btn-pill" onClick={() => window.location.reload()}>Reload</button>
      <a href="/" className="btn-pill-ghost">Home</a>
    </FullPageNote>
  );
}

const appPages = [
  { index: true, element: <Page><HomePage /></Page>, handle: { title: "Home" } },
  { path: "assistant", element: <Page><AssistantPage /></Page>, handle: { title: "Assistant" } },
];

export const router = createBrowserRouter([{ errorElement: <Trouble />, children: [
  { path: "/", element: <Titled title="PROCASTO · Your home, explained"><Landing /></Titled> },
  {
    path: "/demo",
    element: <Titled title="Demo · PROCASTO"><Page><AppShell mode="demo" /></Page></Titled>,
    children: appPages,
  },
  { path: "/login", element: <Navigate to="/demo" replace /> },
  { path: "/signup", element: <Navigate to="/demo" replace /> },
  { path: "/forgot", element: <Navigate to="/demo" replace /> },
  { path: "/reset", element: <Navigate to="/demo" replace /> },
  { path: "/confirm", element: <Navigate to="/demo" replace /> },
  { path: "/app", element: <Navigate to="/demo" replace /> },
  { path: "/app/*", element: <Navigate to="/demo" replace /> },
  { path: "*", element: <NotFound /> },
] }]);
