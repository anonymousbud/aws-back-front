import { messagesList } from "./home/messages-list.js";
import { setupSignInDialog } from "./sign-in/sign-in-dialog.js";
import { setupSignUpDialog } from "./sign-up/sign-up-dialog.js";
import { loginState } from "./logedin/logedin-state.js";
import { logout } from "./logout/logout-action.js";
import { setupMessageForm } from "./post-new-message/message-form.js";
import { seeNewMessages } from "./home/see-new-messages.js";

loginState();
logout();
setupSignInDialog();
setupSignUpDialog();
setupMessageForm();
seeNewMessages(); 
await messagesList(); 
