import React from "react";
import ReactDOM from "react-dom/client";
// Order matters: colors, grounds, shared pieces, home blocks, inner pages. App brings
// the hero and the stats page along, and own.css comes last so it always wins.
import "./theme.css";
import "./grounds.css";
import "./site.css";
import "./home.css";
import "./pages.css";
import App from "./App.jsx";
import "./own.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
