
const fs = require('fs');
const content = fs.readFileSync('test_script.jsx', 'utf8');

// Test with simple function
try {
  // Check if syntax error
  new Function(content);
  console.log('Valid JS (non-JSX)');
} catch (e) {
  console.log('Error message:', e.message);
}
