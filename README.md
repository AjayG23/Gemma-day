# Codebase Documentation Generator 🚀
This Readme file was created using this project itself :)
An AI-powered local codebase documentation generator. It recursively scans folders on your local disk, filters and ranks files, builds highly structured developer prompts, and leverages a local LM Studio server to generate beautiful, production-ready developer markdown wikis.

---

## 📂 Project Structure

The project has been organized into a clean folder structure:

```
.
├── backend/
│   ├── ai.js           # OpenAI client gateway (LM Studio Integration)
│   ├── prompt.js       # Structured AI prompt template
│   ├── scanner.js      # Recursive filtering codebase scanner
│   └── server.js       # Express server & API endpoints
├── frontend/           # React frontend UI (Vite-based)
│   ├── src/
│   │   ├── components/ # Reusable UI components (Sidebar, FolderInput, etc.)
│   │   ├── App.jsx     # Main entry console dashboard
│   │   └── index.css   # Main CSS & styling rules
│   └── package.json
├── package.json        # Main project dependencies & scripts
└── README.md           # Project documentation (this file)
```

---

## 🛠️ How It Works

1. **Scan Codebase (`scanner.js`)**: Runs a recursive scan over the chosen folder path. It automatically skips bulky or generated directories (like `node_modules`, `.git`, `.next`, `dist`, `build`) and filters files by extensions (`.js`, `.ts`, `.tsx`, `.json`). Files are read up to 2,000 characters to manage LLM context windows efficiently.
2. **Prioritization Score**: Critical files like `package.json` are weighted highest (priority score: 100), and core application code folders (`app`, `pages`, `api`, `components`, etc.) receive an elevated score (50).
3. **Structured Prompt Builder (`prompt.js`)**: Constructs a master technical prompt outlining file layouts, contents, and precise requirements for the generated output.
4. **Local LLM Integration (`ai.js`)**: Calls standard OpenAI API completions targeting a local instance of **LM Studio** on `http://localhost:1234/v1` for completely private, offline, and leak-free generation.

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v16+) installed.
* **LM Studio** installed and running on your local machine.

### Step 1: Configure LM Studio
1. Launch **LM Studio**.
2. Download and select your preferred GGUF instruction-tuned model.
3. Turn on the **Local Server** (typically maps to port `1234`).

### Step 2: Set Up and Run the Backend
From the root directory:
```bash
# Install root dependencies (Express, CORS, OpenAI)
npm install

# Start the documentation server (will boot server.js from the backend folder)
npm start
```
The server will now be listening at `http://localhost:3000`.

### Step 3: Set Up and Run the Frontend
In a new terminal window:
```bash
# Navigate to the frontend folder
cd frontend

# Install frontend dependencies
npm install

# Start the Vite React development server
npm run dev
```
Open the provided local URL (usually `http://localhost:5173`) in your browser to interact with the Documentation Console!

---

## 🔮 Future Roadmap

We plan to expand this generator into a robust suite of developer tools:

* **Comprehensive Documentation Creator**: Expand documentation output capabilities, including support for generating complete developer wikis, automated architectural diagrams, API reference books, and unified onboarding guides.
* **Microsoft Word (`.docx`) Generation for Large Projects**: For enterprise scale or offline documentation hand-offs, we will introduce generation pipelines to compile structured `.docx` files formatted beautifully with custom cover pages, tables of contents, and syntax-highlighted code blocks.
* **VS Code Extension**: Transition the interactive web frontend into an official **VS Code Extension**. This will allow developers to right-click any file or directory in their sidebar to instantly generate, preview, and write markdown documentation directly inside their editor without switching windows.
