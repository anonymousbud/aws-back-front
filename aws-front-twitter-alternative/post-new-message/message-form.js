import { messagesList } from "../home/messages-list.js";
import { postNewMessage } from "./message-api.js";

export function setupMessageForm() {
  const form = document.getElementById("post-new-message");
  const textarea = document.getElementById("new-message");

  if (!form || !textarea) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const texte = textarea.value.trim();

    if (!texte) {
      return;
    }

    try {
      const res = await postNewMessage(texte);
      if (res) {
        form.reset();
        await messagesList();
      }
    } catch (error) {
      console.error("Error posting message:", error);
    }
  });
}
