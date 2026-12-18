import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import StatePage from "./pages/state/index.tsx";
import RefPage from "./pages/ref/index.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/state",
    element: <StatePage />,
  },
  {
    path: "/ref",
    element: <RefPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
