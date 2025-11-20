# Local AI CLI & Web UI

This project provides a powerful command-line interface (CLI) and a web-based UI to interact with local AI models running via [Ollama](https://ollama.com/). Use it to chat with models, generate code, or create text right from your terminal or browser.

This is designed to be a starting point for building your own local AI-powered tools and can be extended and published as your own SDK.

## Features

- **CLI Tool**: Interactive chat and direct generation commands.
- **Web Interface**: A simple, clean "copilot-like" UI for generating text and code.
- **Local First**: Connects to your local Ollama instance, keeping your data private.
- **Extensible**: Built with Next.js and Genkit, making it easy to customize.
- **Open Source Ready**: Pre-configured for publishing to NPM.

## Prerequisites

Before you begin, you need to have [Ollama](https://ollama.com/) installed and running on your local machine.

1.  [Download and install Ollama](https://ollama.com/download).
2.  Pull the models you want to use. This project is pre-configured for `llama3` and `codegemma`.

    ```bash
    ollama pull llama3
    ollama pull codegemma
    ```

3.  Ensure the Ollama server is running.

## Local Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd <your-repo-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the Web UI:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser to see the web interface.

4.  **Use the CLI:**
    Open a new terminal window to use the CLI commands.

    -   To start an interactive chat session:
        ```bash
        npm run cli -- chat --model llama3
        ```

    -   To generate text from a single prompt:
        ```bash
        npm run cli -- generate "Write a javascript function to sort an array" --model codegemma
        ```

## How to Publish as an SDK

This project is configured to be published as a Node.js package to NPM.

1.  **Login to NPM:**
    If you haven't already, log in to your NPM account.
    ```bash
    npm login
    ```

2.  **Update `package.json`:**
    -   Change the `name` to your desired package name (e.g., `@your-username/my-local-ai`). Make sure it's unique on NPM.
    -   Update `author`, `repository`, `bugs`, and `homepage` fields to point to your repository.

3.  **Publish the package:**
    ```bash
    npm publish --access public
    ```
    (Use `--access public` if you are publishing to a public scoped package for the first time).

Once published, others can use your CLI by running:
```bash
npx your-package-name chat
```

## Project Structure

-   `src/app/`: Contains the Next.js web application.
-   `src/ai/`: Holds the Genkit AI flows and configuration.
-   `src/cli.ts`: The entry point for the command-line interface.
-   `src/components/`: Shared React components for the UI.
-   `package.json`: Project dependencies and scripts. The `bin` field maps the `local-ai-cli` command to `src/cli.ts`.
