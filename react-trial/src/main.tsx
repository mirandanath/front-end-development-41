import { createRoot } from "react-dom/client";
import "./index.css";
import LandingPage from "./App.tsx";
import Profile from "./pages/profile/index.tsx";
import ContactMe from "./pages/contactme/index.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";

let router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/contactme",
    element: <ContactMe />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
