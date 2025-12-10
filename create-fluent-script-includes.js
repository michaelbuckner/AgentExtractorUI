// Script to create complete Fluent Script Include files from working directory
const fs = require('fs');
const path = require('path');

// Read the working AIAgentDocumentationGenerator.js
const docGenContent = fs.readFileSync(
  path.join(__dirname, 'working', 'AIAgentDocumentationGenerator.js'),
  'utf8'
);

// Escape for template literal
const escaped = docGenContent
  .replace(/\\/g, '\\\\')   // Escape backslashes first
  .replace(/`/g, '\\`')      // Escape backticks
  .replace(/\${/g, '\\${');  // Escape template literal placeholders

// Create the Fluent Script Include file
const fluentContent = `import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

// Complete AIAgentDocumentationGenerator implementation - ${docGenContent.split('\n').length} lines
export const aiAgentDocumentationGenerator = ScriptInclude({
  $id: Now.ID['ai_agent_doc_generator'],
  name: 'AIAgentDocumentationGenerator',
  api_name: 'x_snc_ai_agent_doc.AIAgentDocumentationGenerator',
  script: \`${escaped}\`,
  clientCallable: false,
  active: true
});
`;

// Write to the fluent script-includes directory
const outputPath = path.join(__dirname, 'src', 'fluent', 'script-includes', 'aiAgentDocumentationGenerator.now.ts');
fs.writeFileSync(outputPath, fluentContent, 'utf8');

console.log(`✓ Created ${outputPath}`);
console.log(`  Original file: ${docGenContent.split('\n').length} lines`);
console.log(`  Output file: ${fluentContent.split('\n').length} lines`);
console.log(`  File size: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`);
