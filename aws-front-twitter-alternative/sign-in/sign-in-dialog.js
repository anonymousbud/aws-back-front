import { loginState } from "../logedin/logedin-state.js";
import { setCookie } from "../utils/manage-cookies.js";
import { signIn } from "./sign-in-api.js";

export function setupSignInDialog() {
  const openButton = document.getElementById("login-button");
  const closeButton = document.getElementById("close-sign-in-dialog");
  const dialog = document.getElementById("sign-in-dialog");
  const form = document.getElementById("sign-in-form");
  const feedback = document.getElementById("sign-in-feedback");

  if (!openButton || !closeButton || !dialog || !form || !feedback) {
    return;
  }

  openButton.addEventListener("click", () => {
    feedback.textContent = "";
    feedback.dataset.state = "";
    form.reset();
    dialog.showModal();
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const username = String(formData.get("username") || "");
    const password = String(formData.get("password") || "");

    try {
      const res = await signIn(username, password);
      if (res?.token) {
        feedback.textContent = "Logged in.";
        feedback.dataset.state = "success";
        form.reset();
        setCookie("auth-token", res.token, 7);
        loginState();
        dialog.close();
        return;
      }
      throw new Error(res?.message || "Unable to login.");
    } catch (error) {
      feedback.textContent = error.message;
      feedback.dataset.state = "error";
    }
  });
}
