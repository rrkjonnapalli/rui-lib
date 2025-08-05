import { createBrowserRouter } from "react-router";
import App from "./App.tsx";
// import ControlledForm from "./components/dynamic/ControlledForm.tsx";
import SampleForm from "./components/dynamic/SampleForm.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/form",
    Component: SampleForm,
  },
]);
