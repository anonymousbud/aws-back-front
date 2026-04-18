import { base_url } from "../utils/constants.js";

export async function signUp(username, password) {
  try {
    const response = await fetch(`${base_url}/users/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    console.log("Sign-up response:", data);
    if (data?.userId) {
      return data;
    }
    throw new Error(data?.message || "Unable to create account.");
  } catch (error) {
    console.error("Error during sign-up:", error);
    return null;
  }
}
