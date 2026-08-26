import subprocess
import os
import sys

node_exe = r"C:\Program Files\nodejs\node.exe"
npm_cli = r"C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js"
cwd = os.path.dirname(os.path.abspath(__file__))

print("Executing npm install via node...")
p = subprocess.Popen([node_exe, npm_cli, "install"], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
for line in p.stdout:
    print(line, end="")
p.wait()
print("Exit code:", p.returncode)
