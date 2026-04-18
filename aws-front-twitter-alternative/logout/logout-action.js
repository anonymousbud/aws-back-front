import { loginState } from "../logedin/logedin-state.js";
import { deleteCookie } from "../utils/manage-cookies.js";



export function logout() {
  const logoutButton = document.getElementById('logout-button')
  if (!logoutButton) {
    return;
  }
  logoutButton.addEventListener('click', () => {
    deleteCookie("auth-token");
    loginState() ; 
    // Optionally, you can also add logic here to update the UI immediately after logout.
  }); 
}
