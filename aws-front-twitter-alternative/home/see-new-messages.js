import { messagesList } from "./messages-list.js";



export function seeNewMessages() {
    const newMessagesButton = document.getElementById("see-new-messages");
    if (!newMessagesButton) {
      return;
    }
    newMessagesButton.addEventListener("click", async () => {
      try {
        await messagesList(); 
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.error("Error fetching new messages:", error);
      }
    });
}