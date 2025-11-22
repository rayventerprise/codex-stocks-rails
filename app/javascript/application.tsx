import React from "react";
import { createRoot } from "react-dom/client";
import WatchlistApp from "./components/WatchlistApp";

function mountReactApp(): void {
  const container = document.getElementById("root");
  if (!container) return;

  const root = createRoot(container);
  root.render(<WatchlistApp />);
}

document.addEventListener("DOMContentLoaded", mountReactApp);
