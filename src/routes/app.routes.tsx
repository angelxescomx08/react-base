import { createBrowserRouter } from "react-router";
import { LoginPage } from '../components/LoginPage';
import { ChatPage } from "../components/ChatPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage></LoginPage>,
  },
  {
    path: "/chat",
    element: <ChatPage />
  }
]);