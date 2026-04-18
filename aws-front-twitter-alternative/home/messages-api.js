import { base_url } from "../utils/constants.js" ;

export async function getAllMessages(page = 1) {
  try {
    const res = await fetch(`${base_url}/posts/messages?page=${page}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching messages:", error);
    return [];
  }
}
