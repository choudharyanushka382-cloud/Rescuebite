import re

with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\clean_script.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

bad_tags = re.findall(r'<[0-9\s].*?>|<[0-9].*?', text)
print(f"Found {len(bad_tags)} invalid JSX patterns:")
for b in bad_tags:
    print(repr(b))
