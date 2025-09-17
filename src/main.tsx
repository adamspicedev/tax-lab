import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import { Logo } from "./components/logo.tsx";
import { ModeToggle } from "./components/mode-toggle.tsx";
import { ThemeProvider } from "./contexts/theme.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="flex min-h-screen w-full flex-col items-center justify-start p-4">
        <div className="mx-auto mb-6 flex w-full max-w-3/4 flex-row items-center justify-between border-b border-gray-200 px-4 py-2">
          <Logo />
          <ModeToggle />
        </div>
        <App />
      </div>
    </ThemeProvider>
  </StrictMode>
);
