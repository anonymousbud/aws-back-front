import { signUp } from "./sign-up-api.js";

export function setupSignUpDialog() {
  const openButton = document.getElementById("open-sign-up-dialog");
  const closeButton = document.getElementById("close-sign-up-dialog");
  const dialog = document.getElementById("sign-up-dialog");
  const form = document.getElementById("sign-up-form");
  const feedback = document.getElementById("sign-up-feedback");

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
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (password !== confirmPassword) {
      feedback.textContent = "Passwords do not match.";
      feedback.dataset.state = "error";
      return;
    }

    try {
      const res = await signUp(username, password);
      if (res?.userId) {
        feedback.textContent = "Account created, you can now sign in.";
        feedback.dataset.state = "success";
        form.reset();
        return;
      }
      throw new Error(res?.message || "Unable to create account.");
    } catch (error) {
      feedback.textContent = error.message;
      feedback.dataset.state = "error";
    }
  });
}
