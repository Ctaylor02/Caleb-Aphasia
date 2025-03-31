README - Web Application Setup Instructions
===========================================

This guide will walk you through setting up the environment for running this web application. 
Everything should work out of the box *except* the `apiLanguageModel.js`, which needs a language model to work. 
It is running against caddy (ref/caddy) in the production code, the API_URL will need to be changed to export const API_URL = "http://localhost:3001/api/generate" in order to work with the steps below. 
You can tweak this file to use any language model you want, but here’s how to get it working with the same stack used during development (confirmed working as of March 31, 2025).

-------------------------------------------
1. Required Software
-------------------------------------------

Install the following programs:

- Node.js: https://nodejs.org
- Ollama: https://ollama.com

-------------------------------------------
2. Set Up the Language Model
-------------------------------------------

After installing Ollama, open a terminal and run:

    ollama run phi4

This will download and start the `phi4` language model.

-------------------------------------------
3. Set Up the Proxy Server
-------------------------------------------

This is necessary to handle CORS headers so that the frontend can communicate with the language model without issues.

Steps:

1. Create a new folder named `proxy-server` (place it alongside your web files).
2. Copy or create a `server.js` file in this folder (a reference implementation is provided in ref/proxy-server/server.js).

In a terminal pointed to the `proxy-server` folder, run:

    npm init -y
    npm install express cors node-fetch

If you run into an execution policy issue on Windows:

- Open the terminal as Administrator
- Run:

      Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

Then, start the proxy server:

    node server.js

-------------------------------------------
4. Serve the Web Files
-------------------------------------------

In your web files folder, open a terminal and run:

    npm install -g http-server

(If needed, apply the execution policy bypass again.)

Then start the server:

    http-server -p 8080

-------------------------------------------
5. Launch the App
-------------------------------------------

Open your web browser and navigate to:

    http://localhost:8080

You're all set!

