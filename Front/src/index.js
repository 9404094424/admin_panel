import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
import Pagerout from "./Pagerout";
import App from "./Page/App";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
   <BrowserRouter>
   <App/>
  </BrowserRouter>
);