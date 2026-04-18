import { base_url } from "../utils/constants.js";

export async function signIn(username, password) {
  try {
    const response = await fetch(`${base_url}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    console.log("Sign-in response:", data);
    if (data?.token) {
      return data;
    }
    throw new Error(data?.message || "Unable to login.");
  } catch (error) {
    console.error("Error during sign-in:", error);
    return null;
  }
}
