import re

with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\test_script.jsx', 'r', encoding='utf-8') as f:
    code = f.read()

# Replace dangerous < inside text with safe entities or words
code = code.replace("(&lt;15m)", "(under 15 mins)")
code = code.replace("(<15m)", "(under 15 mins)")
code = code.replace("(<45m)", "(under 45 mins)")
code = code.replace("(<30m)", "(under 30 mins)")
code = code.replace("(<90 mins", "(under 90 mins")
code = code.replace("(<1h", "(under 1 hour")
code = code.replace("(<30m Remaining)", "(under 30 mins remaining)")
code = code.replace("(<4°C)", "(&lt;4°C)")
code = code.replace("(< 1 Minute", "(&lt; 1 Minute")
code = code.replace("< 20 kg", "&lt; 20 kg")

# In tracking stages
code = code.replace("currentStage < 5", "(currentStage < 5)")
code = code.replace("currentStage < 6", "(currentStage < 6)")
code = code.replace("currentStage < 7", "(currentStage < 7)")

with open(r'c:\Users\Administrator\Desktop\ag-kit-main\rescuebite\clean_script.jsx', 'w', encoding='utf-8') as f:
    f.write(code)

print("Created clean_script.jsx")
