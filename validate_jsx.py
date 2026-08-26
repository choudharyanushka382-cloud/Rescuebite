with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\test_script.jsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for idx, line in enumerate(lines, 1):
    # Check for < followed by space or digit or special char that isn't a tag
    import re
    matches = re.findall(r'<(?![a-zA-Z/!_])', line)
    if matches:
        print(f"Line {idx}: Unescaped '<' found -> {line.strip()}")
