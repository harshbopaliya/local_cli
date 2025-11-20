# **App Name**: CodePilot Local

## Core Features:

- Code Generation via Ollama: Generate code snippets based on the provided context and instructions, streamed in real-time using the Ollama runtime. Uses strict prompts to control the generation behavior and ensure deterministic coding output. The AI reasons to select code segments to include. Must refuse to access files not present in the context.
- Context-Aware Coding: The application analyzes the user's selected files and folders (the 'context') and uses this context to provide relevant coding suggestions and code completion.
- Monaco Editor Integration: Integrate the Monaco Editor for a rich, desktop-like code editing experience.
- Real-time Streaming Output: Stream AI output in real time to the user interface, providing immediate feedback as the code is generated.
- Workspace File Management: Safe atomic read and write workspace files, integrated file-locking mechanisms, and workspace root enforcement to prevent unauthorized file access and modification.
- Modular FastAPI Backend: The backend will pass the strict system prompt, user instruction (the {user_prompt} placeholder), and serialized context (the {context} placeholder) to the LLM. Build the application to return refusals when forbidden content such as environment variables and files not present in the user provided context are being accessed.
- Ollama Model Selection: Select an Ollama model from a dropdown menu to customize the code generation process.

## Style Guidelines:

- Primary color: A deep teal (#008080) to evoke a sense of sophistication, intelligence, and reliability which complements the technical nature of the app.
- Background color: A desaturated, dark teal (#0A3636) to maintain the sophisticated, technical feel in a dark color scheme.
- Accent color: A muted seafoam green (#70B8B8) to create contrast and highlight interactive elements without distracting from the code.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, computerized aesthetic. Body text: 'Inter' (sans-serif) for a clean, readable interface.
- Code font: 'Source Code Pro' (monospace) for clear presentation of code snippets within the editor and AI output.
- Use minimalist, line-based icons for file types, actions, and model selection to maintain a clean and professional look.
- Divide the application into three main sections: a sidebar for file management and model selection, a Monaco Editor view for code editing, and a right panel for real-time AI output and change application.
- Use subtle animations for loading states and real-time AI output updates to improve the user experience without being distracting.