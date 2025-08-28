import { createBrowserRouter } from "react-router";
import { LoginPage } from '../components/LoginPage';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage></LoginPage>,
  },
  {
    path: "/chat",
    element: <></>
  }
]);