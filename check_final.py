import re

with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\index.html', 'r', encoding='utf-8') as f:
    text = f.read()

scripts = re.findall(r'<script type="text/babel">(.*?)</script>', text, re.DOTALL)
if scripts:
    bad_tags = re.findall(r'<[0-9\s].*?>|<[0-9].*?', scripts[0])
    print(f"Remaining bad tags count: {len(bad_tags)}")
    if bad_tags:
        for b in bad_tags:
            print(repr(b))
    else:
        print("PERFECT! 0 bad tags found!")
else:
    print("No script found")
