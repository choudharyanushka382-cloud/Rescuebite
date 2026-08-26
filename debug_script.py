import re

with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\index.html', 'r', encoding='utf-8') as f:
    content = f.read()

scripts = re.findall(r'<script type="text/babel">(.*?)</script>', content, re.DOTALL)
print(f"Found {len(scripts)} babel scripts")
if scripts:
    with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\test_script.jsx', 'w', encoding='utf-8') as out:
        out.write(scripts[0])
    print("Wrote test_script.jsx")
