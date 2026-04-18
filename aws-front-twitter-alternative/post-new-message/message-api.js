import { base_url } from "../utils/constants.js";
import { getCookie } from "../utils/manage-cookies.js";

export async function postNewMessage(texte) {
  const token = getCookie("auth-token");

  try {
    if (!token) {
      throw new Error("Missing auth token.");
    }
    const response = await fetch(`${base_url}/posts/post`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ texte }),
    });
    const data = await response.json(); 
    if (data?.postId) {
      return data;
    }
    throw new Error(data?.message || "Unable to post message.");
    
  } catch (error) {
    console.error("Error posting message:", error);
    return null; 
  }
}
