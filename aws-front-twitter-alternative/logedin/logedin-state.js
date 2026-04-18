import { getCookie } from "../utils/manage-cookies.js";



export function loginState() {
  const userToken = getCookie("auth-token");
  console.log("User token found:", userToken);
  
  if (userToken) {
    // User is logged in, you can add logic here to fetch user-specific data or update the UI accordingly.
    const signInSignUp = document.getElementById("sign-in-up");
    if (signInSignUp) {
      signInSignUp.classList.add("hidden");
    }
    const logOutButton = document.getElementById("logout-button");
    if (logOutButton) {
      logOutButton.classList.remove("hidden");
    }

    const addNewMessageSection = document.getElementById(
      "add-new-message-form",
    );
    if (addNewMessageSection) {
      addNewMessageSection.classList.remove("hidden");
    }
  }else {
    // User is not logged in, ensure the UI reflects that state.
    const signInSignUp = document.getElementById("sign-in-up");
    if (signInSignUp) {
      signInSignUp.classList.remove("hidden");
    }
    const logOutButton = document.getElementById("logout-button");
    if (logOutButton) {
      logOutButton.classList.add("hidden");
    }
    const addNewMessageSection = document.getElementById(
      "add-new-message-form",
    );
    if (addNewMessageSection) {
      addNewMessageSection.classList.add("hidden");
    }
    
  }
}
