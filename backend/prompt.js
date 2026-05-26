/**
 * Builds a structured AI prompt asking the LLM to generate comprehensive
 * codebase documentation with specific requested sections.
 * 
 * @param {Array<{path: string, content: string, isTruncated: boolean}>} files - Array of scanned files.
 * @returns {string} The structured prompt for the LLM.
 */
function buildPrompt(files) {
  let codebaseContext = '';
  
  for (const file of files) {
    codebaseContext += `=========================================\n`;
    codebaseContext += `FILE: ${file.path}${file.isTruncated ? ' (TRUNCATED - first 2,000 chars)' : ''}\n`;
    codebaseContext += `=========================================\n`;
    codebaseContext += `${file.content}\n\n`;
  }
  
  return `You are an expert senior software engineer and technical writer. Your task is to generate comprehensive, professional, and well-structured codebase documentation in Markdown format based on the codebase source code files provided below.

Here are the scanned codebase files:

${codebaseContext}

---

Please generate high-quality Markdown documentation containing exactly the following sections:

1. **Project Overview**
   - A clear, high-level summary of the codebase, its main objectives, and core functionality.

2. **Detected Tech Stack**
   - A bulleted list of all programming languages, major framework components, libraries, and tools detected (e.g., from imports and package.json), along with their purpose in the project.

3. **Folder Structure Explanation**
   - An ASCII or Unicode directory tree representation of the codebase, followed by an explanation of the purpose of key directories and files.

4. **Important Modules**
   - A deep-dive review of key modules, components, services, or files, outlining their functions, exported elements, and how they connect.

5. **API Summary**
   - Detailed documentation of any exposed HTTP/REST API endpoints, WebSocket event handlers, or Next.js route handlers, including request/response formats. If none are found, outline internal APIs or critical function signatures.

6. **Setup Instructions**
   - Clear, step-by-step instructions on how to install dependencies, configure necessary settings (like environment variables), and run the project locally.

7. **Possible Refactor Suggestions**
   - Actionable, highly constructive suggestions for code improvement, structural reorganization, performance optimizations, or adherence to best practices.

Please do not include any conversational intro/outro (e.g., "Here is the documentation..."). Start directly with the title of the documentation.`;
}

module.exports = {
  buildPrompt
};
