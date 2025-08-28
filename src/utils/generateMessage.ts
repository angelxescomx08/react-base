import type { Message } from "../components/Chat";

export function generateMessage(message: Message) {
  const messageText = message.message.toLocaleLowerCase();
  if (messageText.includes("hola") || messageText.includes("buenas")) {
    return `Hola, ${message.userName}`
  }

  if (messageText.includes("necesito ayuda")) {
    return `Èn un momento lo estaremos asistiendo`
  }
  if (messageText.includes("gracias")) {
    return `Estamos aquí para ayudarte`
  }

  return `Gracias por tu mensaje, ${message.userName}`
}