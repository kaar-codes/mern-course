"use strict";

import React from "react";
import { createRoot } from "react-dom/client";

const domNode = document.getElementById("root");
const root = createRoot(domNode);

function App() {
  return <h1>Hello Everyone</h1>;
}

root.render(<App />);
