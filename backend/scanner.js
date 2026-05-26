const fs = require('fs');
const path = require('path');

// Directories to ignore during scanning
const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next']);

// File extensions allowed for reading
const ALLOWED_EXTENSIONS = new Set(['.js', '.ts', '.tsx', '.json']);

// Prioritized folders and files (highest weight first)
const PRIORITIZED_FOLDERS = ['app', 'pages', 'api', 'components', 'services', 'lib'];

/**
 * Calculates a priority score for a given relative path.
 * package.json gets the highest priority (100).
 * Files inside app, pages, api, components, services, or lib get priority (50).
 * All other files get (0).
 * 
 * @param {string} relativePath - The normalized relative path of the file.
 * @returns {number} The priority score.
 */
function getPriorityScore(relativePath) {
  const normalized = relativePath.replace(/\\/g, '/');
  
  if (normalized === 'package.json') {
    return 100;
  }
  
  const segments = normalized.split('/');
  for (const folder of PRIORITIZED_FOLDERS) {
    if (segments.includes(folder)) {
      return 50;
    }
  }
  
  return 0;
}

/**
 * Recursively scans a directory and extracts file names and contents.
 * 
 * @param {string} dir - The absolute directory path.
 * @param {string} rootDir - The initial root directory to compute relative paths.
 * @returns {Array<{path: string, content: string, score: number}>} Scanned files.
 */
function scanDirRecursive(dir, rootDir) {
  let results = [];
  
  try {
    const list = fs.readdirSync(dir);
    
    for (const file of list) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // If directory is in ignore list, skip it completely and log it
        if (IGNORE_DIRS.has(file)) {
          const relativeDir = path.relative(rootDir, fullPath);
          console.log(`[SCANNER] [IGNORED DIR] Skipping: ${relativeDir}`);
          continue;
        }
        // Recurse into directory
        results = results.concat(scanDirRecursive(fullPath, rootDir));
      } else if (stat.isFile()) {
        const ext = path.extname(file).toLowerCase();
        const relativePath = path.relative(rootDir, fullPath);
        
        // Only read specified extensions
        if (ALLOWED_EXTENSIONS.has(ext)) {
          try {
            // Read content and limit to maximum 2,000 characters
            const rawContent = fs.readFileSync(fullPath, 'utf8');
            const truncatedContent = rawContent.slice(0, 2000);
            const score = getPriorityScore(relativePath);
            
            const isTruncated = rawContent.length > 2000;
            const sizeLabel = isTruncated 
              ? `Truncated (2,000 / ${rawContent.length.toLocaleString()} chars)` 
              : `Full (${rawContent.length.toLocaleString()} chars)`;
            
            console.log(`[SCANNER] [READ] ${relativePath} | Size: ${sizeLabel} | Priority Score: ${score}`);
            
            results.push({
              path: relativePath,
              content: truncatedContent,
              score: score,
              isTruncated: isTruncated
            });
          } catch (readErr) {
            console.error(`[SCANNER] Error reading file ${relativePath}: ${readErr.message}`);
          }
        } else {
          // Log non-supported files inside non-ignored directories to show filtering
          console.log(`[SCANNER] [SKIPPED EXT] ${relativePath} (Unsupported extension: "${ext}")`);
        }
      }
    }
  } catch (err) {
    console.error(`[SCANNER] Error scanning directory ${dir}: ${err.message}`);
  }
  
  return results;
}

/**
 * Main scan function.
 * Scans a folder recursively, filters/truncates files, and sorts them by priority.
 * 
 * @param {string} absoluteFolderPath - The absolute folder path to scan.
 * @returns {Array<{path: string, content: string, isTruncated: boolean}>} Sorted files list.
 */
function scanCodebase(absoluteFolderPath) {
  console.log(`\n[SCANNER] Starting scan of folder: ${absoluteFolderPath}`);
  
  if (!fs.existsSync(absoluteFolderPath)) {
    throw new Error(`Folder path does not exist: ${absoluteFolderPath}`);
  }
  
  const stat = fs.statSync(absoluteFolderPath);
  if (!stat.isDirectory()) {
    throw new Error(`Provided path is not a directory: ${absoluteFolderPath}`);
  }
  
  const files = scanDirRecursive(absoluteFolderPath, absoluteFolderPath);
  
  // Sort files by priority score descending
  files.sort((a, b) => b.score - a.score);
  
  console.log(`[SCANNER] Scan complete. Total files analyzed: ${files.length}\n`);
  
  // Map back without the score property to keep the payload clean
  return files.map(f => ({
    path: f.path,
    content: f.content,
    isTruncated: f.isTruncated
  }));
}

module.exports = {
  scanCodebase
};
