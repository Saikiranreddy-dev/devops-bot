from tinydb import TinyDB
import os

# Create database
db = TinyDB('C:/Users/SHASHI KIRAN/DevopsBot/devops-bot/database/runbooks.json')

# Read runbooks
runbooks_path = "C:/Users/SHASHI KIRAN/DevopsBot/devops-bot/runbooks"
files = os.listdir(runbooks_path)

for filename in files:
    if filename.endswith(".md"):
        filepath = os.path.join(runbooks_path, filename)
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()

        db.insert({
            "filename": filename,
            "content": content
        })
        print(f"Loaded: {filename}")

print("Done!")
print(f"Total runbooks: {len(db)}")