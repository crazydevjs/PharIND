import { ViewTransition, type ReactNode } from "react";
import { Footer } from "./Footer";
import { Turning } from "./Turning";

/** Every page is wrapped in this. The header lives in the layout and stays still while pages change. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <Turning />
      <ViewTransition enter="turn" exit="none" default="none">
        <div className="turn no-print" aria-hidden />
      </ViewTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
