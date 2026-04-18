import { getAllMessages } from "./messages-api.js";
import {
  authorDateContainerStyle,
  authorStyle,
  dateStyle,
  messageCardStyle,
  messageTextStyle,
} from "./messages-style.js";
import { formatMessageDate } from "../utils/format-message-date.js";

function messageItem(message) {
  const container = document.createElement("div");
  const authoDateContainer = document.createElement("div");

  const author = document.createElement("p");
  const date = document.createElement("p");
  const content = document.createElement("p");
  author.textContent = message.author;
  date.textContent = formatMessageDate(message.date);
  content.textContent = message.texte;

  authoDateContainer.appendChild(author);
  authoDateContainer.appendChild(date);
  container.className = messageCardStyle;
  authoDateContainer.className = authorDateContainerStyle;
  author.className = authorStyle;
  date.className = dateStyle;
  content.className = messageTextStyle;

  container.appendChild(authoDateContainer);
  container.appendChild(content);

  return container;
}

export async function messagesList() {
  const messagesContainer = document.getElementById("browse-messages");
  const targetObserver = document.getElementById("observe-target");

  if (!messagesContainer || !targetObserver) {
    return;
  }

  if (targetObserver._messagesObserver) {
    targetObserver._messagesObserver.disconnect();
  }

  let currentPage = 0;
  let hasMoreMessages = true;
  let isLoading = false;

  function clearMessages() {
    const messageElements = messagesContainer.querySelectorAll(
      '[data-message-item="true"]',
    );

    messageElements.forEach((element) => {
      element.remove();
    });
  }

  async function loadPage(page) {
    if (isLoading) {
      return;
    }

    isLoading = true;
    targetObserver.textContent = "Loading more messages...";

    try {
      const messages = await getAllMessages(page);
      const posts = messages?.posts || [];
      const totalPosts = Number(messages?.totalPosts) || 0;
      const limit = Number(messages?.limit) || 10;

      if (page === 1) {
        clearMessages();
      }

      posts.forEach((message) => {
        const messageElement = messageItem(message);
        messageElement.dataset.messageItem = "true";
        messagesContainer.insertBefore(messageElement, targetObserver);
      });

      currentPage = Number(messages?.page) || page;
      hasMoreMessages = currentPage * limit < totalPosts;

      if (posts.length === 0 && page === 1) {
        targetObserver.textContent = "No messages yet.";
      } else if (hasMoreMessages) {
        targetObserver.textContent = "Scroll to load more messages...";
      } else {
        targetObserver.textContent = "No more messages to load.";
      }
    } catch (error) {
      console.error("Error loading messages:", error);
      targetObserver.textContent = "Unable to load messages.";
      hasMoreMessages = false;
    } finally {
      isLoading = false;
    }
  }

  const observer = new IntersectionObserver(
    async (entries) => {
      if (!entries[0].isIntersecting || !hasMoreMessages || isLoading) {
        return;
      }

      await loadPage(currentPage + 1);

      if (!hasMoreMessages) {
        observer.disconnect();
      }
    },
    { threshold: 1.0 },
  );

  targetObserver._messagesObserver = observer;

  await loadPage(1);

  if (hasMoreMessages) {
    observer.observe(targetObserver);
  }
}
