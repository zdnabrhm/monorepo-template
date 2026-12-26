# 0004: Sign-in page

- **Date:** 2026-12-26
- **Status:** Accepted
- **Related:** [Tasks CRUD](./0001-tasks-crud.md)

## Behavior

- Show the product mark and name, so visitors know what they are signing in to. Projects made from this template replace both.
- Sign-in and sign-up share `/login`. Switching between them clears the form and hides the password again.
- Focus the first field when the page opens or the form switches to sign-up.
- Let users show or hide the password.
- Show the password length rule during sign-up before the form is submitted.

## Out of scope

- A product preview next to the form. Tasks are a removable example, so every project would have to replace it.
- Password reset. The API does not support it yet.
