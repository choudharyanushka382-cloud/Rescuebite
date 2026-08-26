import subprocess
import os

node_code = """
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
"""

with open('test_node.js', 'w', encoding='utf-8') as f:
    f.write(node_code)

res = subprocess.run([r"C:\Program Files\nodejs\node.exe", "test_node.js"], capture_output=True, text=True)
print("Node output:", res.stdout)
print("Node err:", res.stderr)
