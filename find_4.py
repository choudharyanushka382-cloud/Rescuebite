with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for idx, l in enumerate(lines, 1):
    if '<4' in l:
        print(f"Line {idx}: {l.strip()}")
