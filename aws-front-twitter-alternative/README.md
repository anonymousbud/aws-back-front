# X-Stream

X-Stream is a Twitter-like front-end application built with vanilla JavaScript, Tailwind CSS, and a single HTML entry point. It lets users create an account, sign in, browse messages, and publish new posts through a REST API.

## Functionalities

- View the public message feed from newest data provided by the API
- Load more messages with infinite scroll pagination
- Open a sign-up dialog to create a new account
- Open a sign-in dialog to log in with an existing account
- Store the authentication token in cookies
- Show or hide actions depending on login state
- Post a new message when the user is authenticated
- Refresh the feed from the interface to see newly available messages
- Keep the codebase modular, with each feature split into its own JavaScript file

## Tech Stack

- HTML
- CSS
- Tailwind CSS via CDN
- Vanilla JavaScript modules
- Fetch API for backend communication

## Project Structure

```text
.
|-- assets/
|-- design/
|-- home/
|-- logedin/
|-- logout/
|-- post-new-message/
|-- public/
|-- sign-in/
|-- sign-up/
|-- style/
|-- utils/
|-- index.html
|-- index.js
```

## Live URL

Add your deployed project link here:

[Live Demo](https://aws-x-alternative.vercel.app/)
## Notes

- The project follows a simple modular structure without frameworks.
- The interface is rendered on the client side.
- Styling is handled with one CSS file and Tailwind utility classes.
