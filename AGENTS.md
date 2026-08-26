<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

project rules 

1.mandatory.

make sure the component not cross 300 lines of code 

2.there is always consistency , inisde page we will wrap form like this

3.before implementing any feature ask me request response dto name which is match with backend.

4. will use redux toolkit for state management & redux persist for token
5.axios for api calls & rather than adding the jwt token everywhere will configure in axios.
6. build one feature at time like login register.
7. use shadcn for ui.


1) types 

it doesnt matter either there is one file or multiple always use folder naming 
like if the type is define based blog then create folder
Blog (PascalCase) Same As Category 

Naming Convention for types 
  if the request dto then use like this 

  we will add request & response based on feature wise.
  like Auth
    -auth.type.ts now we will use interface like this 
    make sure that file name shouild be always like this 
    
    FileNameRequestDTO
    FileNameResponseDTO

    example 

    export interface LoginRequestDTO {
    Email: string;
    Password: string;
}


import React from 'react';

follow this convention 

export default function Login() {
  return (
    <div>
      <LoginForm/>
    </div>
  );
}


