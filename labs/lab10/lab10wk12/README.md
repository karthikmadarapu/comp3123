# Lab 10: React Redux & JWT Authentication Demo

A React application demonstrating **Redux** state management and **JSON Web Token (JWT)** authentication concepts[cite: 1]. Users can log in to receive a JWT, view decoded token claims and live Redux store state, access a protected area, and log out to clear authentication state.

## Concepts Covered

### Redux Architecture
* **State:** Holds the current authentication data (`token`, `user`, `error`).
* **Store:** The centralized Redux store (`configureStore`) holding application state and exposing `dispatch` and state subscriptions.
* **Action:** Plain objects describing events (such as `loginSuccess`, `loginFailed`, and `logout`).
* **Dispatch:** Sending actions to the store via `useDispatch()` so state updates follow a predictable flow.
* **Reducer:** Pure state-transition logic inside `authSlice` that updates state immutably in response to dispatched actions.
* **Subscribe:** React components reading state via `useSelector()` so the UI updates automatically when state changes.

### JWT (JSON Web Token)
* Structured into three dot-separated Base64URL parts: **Header.Payload.Signature**.
* **Header:** Identifies token type (`JWT`) and signing algorithm.
* **Payload:** Contains claims (such as `sub`, `username`, `role`, `iat`, and `exp`). *(Note: Payloads are encoded, not encrypted—never store sensitive secrets or passwords in them.)*
* **Signature:** Used to verify token integrity and prevent tampering.

## Project Structure

```text
├── public/
│   └── index.html
├── src/
│   ├── app/
│   │   └── store.js              # Configures Redux store and combines reducers
│   ├── features/
│   │   └── auth/
│   │       └── authSlice.js      # Auth state, reducers, and action creators
│   ├── utils/
│   │   └── jwt.js                # Helper functions for creating/decoding JWTs
│   ├── App.js                    # Login form, JWT inspector, protected view, and logout
│   └── index.js                  # Wraps <App/> with <Provider store="{store}">
├── package.json
└── README.md