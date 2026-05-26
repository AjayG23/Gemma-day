const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Import system modules
const { scanCodebase } = require('./scanner');
const { buildPrompt } = require('./prompt');
const { generateDocs } = require('./ai');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable Cross-Origin Resource Sharing (CORS) for frontend integrations
app.use(cors());

// Parse JSON request payloads
app.use(express.json());

// Simple logging middleware for incoming requests
app.use((req, res, next) => {
  console.log(`\n[SERVER] ${new Date().toISOString()} | ${req.method} ${req.url}`);
  next();
});

/**
 * POST /generate
 * Receives an absolute folder path, scans the codebase recursively, 
 * builds a structured prompt, queries the local LM Studio, and returns 
 * the generated documentation in markdown.
 */
app.post('/generate', async (req, res) => {
  const { folder } = req.body;
  
  // Validation: folder field must be present
  if (!folder) {
    return res.status(400).json({ 
      error: 'Missing required field: "folder". Expected body format: { "folder": "absolute-path" }' 
    });
  }
  
  // Resolve path to make sure it's correct
  const resolvedPath = path.resolve(folder);
  
  // Validation: Verify absolute path
  if (!path.isAbsolute(folder)) {
    return res.status(400).json({ 
      error: `The folder path must be an absolute path. Provided: "${folder}"` 
    });
  }
  
  // Validation: Verify path exists
  if (!fs.existsSync(resolvedPath)) {
    return res.status(400).json({ 
      error: `The folder path does not exist on disk: "${resolvedPath}"` 
    });
  }
  
  // Validation: Verify path is a directory
  try {
    const stats = fs.statSync(resolvedPath);
    if (!stats.isDirectory()) {
      return res.status(400).json({ 
        error: `The provided path is a file, not a directory: "${resolvedPath}"` 
      });
    }
  } catch (err) {
    return res.status(500).json({ 
      error: `Error checking folder status: ${err.message}` 
    });
  }
  
  try {
    console.log(`[SERVER] Processing request to document folder: "${resolvedPath}"`);
    
    // 1. Scan codebase recursively, sorting and prioritizing
    const files = scanCodebase(resolvedPath);
    
    if (files.length === 0) {
      console.log(`[SERVER] No supported files (.js, .ts, .tsx, .json) found in directory.`);
      return res.status(400).json({ 
        error: 'No source files found matching supported extensions (.js, .ts, .tsx, .json).' 
      });
    }
    
    // 2. Build structured prompt
    console.log(`[SERVER] Building AI prompt with ${files.length} code files...`);
    const prompt = buildPrompt(files);
    
    // 3. Request documentation from LM Studio local server
    console.log(`[SERVER] Requesting generation from local LLM...`);
    const markdownDocs = await generateDocs(prompt);
    
    console.log(`[SERVER] Generation complete! Sending documentation response...`);
    
    // 4. Return markdown response
    return res.status(200).json({
      docs: markdownDocs
    });
    
  } catch (error) {
    console.error(`[SERVER] Error generating documentation: ${error.stack || error.message}`);
    return res.status(500).json({ 
      error: `Internal Server Error during documentation generation: ${error.message}` 
    });
  }
});

// Root check endpoint for sanity check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', uptime: process.uptime() });
});

// Initialize and start listening
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 Codebase Documentation Generator is live!`);
  console.log(`   Local Server URL: http://localhost:${PORT}`);
  console.log(`   POST /generate ready for client requests`);
  console.log(`======================================================\n`);
});
