# Next.js Agent Rules

<!-- BEGIN:nextjs-agent-rules -->

> **This is NOT the Next.js you know**
>
> This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.
>
> This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Rules

## 1. Mandatory

* Make sure the component does not cross **300 lines of code**.
* There should always be consistency. Inside a page, we will wrap the form like this:
* Before implementing any feature, ask me for the **Request DTO** and **Response DTO** name that matches the backend.
* We will use **Redux Toolkit** for state management and **Redux Persist** for the token.
* Use **Axios** for API calls. Rather than adding the JWT token everywhere, configure it in Axios.
* Build **one feature at a time**, like Login, then Register.
* Use **shadcn** for UI.

# Types

It doesn't matter whether there is one file or multiple files. Always use folder naming.

For example, if the type is defined based on `Blog`, then create a folder:

```text
Blog/
```

Use **PascalCase**, same as `Category`.

## Naming Convention for Types

For Request DTOs, use the following convention.

We will add Request and Response based on the feature.

For example:

```text
Auth/
```

Use the following file naming convention:

```text
FileNameRequestDTO
FileNameResponseDTO
```

### Example

```typescript
export interface LoginRequestDTO {
  Email: string;
  Password: string;
}
```

# Component Convention

Follow this convention:

```typescript
import React from 'react';

export default function Login() {
  return (
    <div>
      <LoginForm />
    </div>
  );
}

#dont use localstorage everywhere just create one localstorag.ts file inisde lib folder and use that

#Toast(Sooner functionality)
# Toast Utility

Create a centralized toast utility for the project.

* Create one dedicated file for all toast types.
* Include:

  * Success
  * Error
  * Warning
  * Info
  * Loading
  * Dismiss
* Use the existing toast library already configured in the project.
* Do not install another toast library.
* The rest of the application should use this centralized utility instead of directly calling `toast.success()`, `toast.error()`, etc.
* Keep it simple; no unnecessary abstraction or extra files.

```
