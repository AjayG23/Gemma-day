const { OpenAI } = require('openai');

// Load environment variables if dotenv is present, though we default gracefully
const baseURL = process.env.LM_STUDIO_BASE_URL || 'http://localhost:1234/v1';
const modelName = process.env.LM_STUDIO_MODEL || 'local-model';
// LM Studio doesn't strictly enforce an API key, so we use a dummy string
const apiKey = process.env.OPENAI_API_KEY || 'lm-studio';

console.log(`[AI] Configuring OpenAI client:`);
console.log(`     Base URL: ${baseURL}`);
console.log(`     Model:    ${modelName}`);

const openai = new OpenAI({
  apiKey: apiKey,
  baseURL: baseURL
});

/**
 * Sends the structured prompt to LM Studio using OpenAI SDK.
 * 
 * @param {string} prompt - The fully formatted prompt with code structure.
 * @returns {Promise<string>} The generated markdown documentation.
 */
async function generateDocs(prompt) {
  console.log(`[AI] Sending prompt to local LLM server...`);
  console.time('[AI] Total Generation Time');
  
  try {
    const response = await openai.chat.completions.create({
      model: modelName,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      // Low temperature for more deterministic, structured summary response
      temperature: 0.2
    });
    
    console.timeEnd('[AI] Total Generation Time');
    
    if (response && response.choices && response.choices[0] && response.choices[0].message) {
      console.log('[AI] Generation completed successfully.');
      return response.choices[0].message.content;
    } else {
      throw new Error('Received empty or unexpected response format from local LLM server.');
    }
  } catch (error) {
    console.timeEnd('[AI] Total Generation Time');
    console.error(`[AI] Error calling local LLM server: ${error.message}`);
    
    // Provide a helpful hint for common connection issues
    if (error.code === 'ECONNREFUSED') {
      console.error(`\n[AI] HINT: Is your LM Studio server running on ${baseURL}? Make sure local server is turned on inside LM Studio with port 1234.\n`);
    }
    
    throw error;
  }
}

module.exports = {
  generateDocs
};
