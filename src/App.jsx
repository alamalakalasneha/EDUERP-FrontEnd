import { RouterProvider } from "react-router";
import { router } from "./routes"; // Removed .tsx extension reference

export default function App() {
  return <RouterProvider router={router} />;
}