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

Request & Resposne file create inside existing module 
like auth.type.ts like that dont create new file for req & response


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

#validation

for validation we need to create saperate folder 
rather than defining inside componennt

inside validation also create feature wise folder like 
Auth etc 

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

For API calling, we will use **services**, and for API endpoints, we will create one centralized **endpoint file**.

### Rules

* All API calls must be handled through **service files**.
* Do not write API calls directly inside components/pages.
* All API endpoint URLs must be centralized in one file.
* Do not hardcode endpoint URLs inside service methods.
* Create service files feature-wise, for example:

  * `auth.service.ts`
  * `blog.service.ts`
  * `comment.service.ts`
* Use the existing Axios configuration for API requests.
* Keep endpoint names consistent and reusable across the application.
* Before implementing a feature, use the backend endpoint provided for that feature.

### Example

```typescript
// api-endpoints.ts

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
  },

  BLOG: {
    GET_ALL: "/api/blog",
    GET_BY_ID: "/api/blog/:id",
    CREATE: "/api/blog",
    UPDATE: "/api/blog/:id",
    DELETE: "/api/blog/:id",
  },
};
```

```typescript
// auth.service.ts

// Use API_ENDPOINTS.AUTH.LOGIN for the login API call.
// Use API_ENDPOINTS.AUTH.REGISTER for the register API call.
```

whenever called the service rather than passing the object like this 
{
  firstname:"",
  lastname:"",
} etc etc just hold the object value in variable & the variable name also fix 
formData so use like below 

const formData = {
        FirstName: data.firstName,
        LastName: data.lastName,
        Email: data.email,
        Password: data.password,
        ConfirmPassword: data.confirmPassword,
        Role: data.role,
        Bio: data.bio || "",
        Avatar: avatarFile,
      }

**Important:** If a backend endpoint is not known, ask me for the endpoint instead of guessing it.

if the backend response not come as frontend needed tell me that
the backend response look like this if not then i will modify in backend.

api response from backend always come like this 
{
  "success": false,
  "statusCode": 500,
  "message": "Object reference not set to an instance of an object.",
  "data": null
}

message contain either success message or error message.

make sure there is very less code availabe inside page.tsx use component 

while deleting something make sure that dont use alert use shadcn dialogue which is good option.

while implementing the any features please dont add comments & make sure only add when the code is complex
# dont use 
```
