import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = document.getElementById("root");

const app = ReactDOM.createRoot(root);

app.render(
  <StrictMode>
    <App />,
  </StrictMode>,
);
