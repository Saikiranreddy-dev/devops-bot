import requests

response = requests.post(
    "http://localhost:11434/api/generate",
    json={
        "model": "phi3:latest",
        "prompt": "say hello in one sentence",
        "stream": False
    },
    timeout=60
)

print("Status:", response.status_code)
print("Response:", response.text[:500])