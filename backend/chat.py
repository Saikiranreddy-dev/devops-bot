import requests
import json
from search import search_runbooks
def ask_bot(question):
    results = search_runbooks(question)
    if results:
        context = "\n\n".join([r['content'] for r in results])
    else:
        context = "No specific runbook found."
    prompt = f"""You are a senior DevOps engineer.
    Use the context below to answer the question.
    CONTEXT:
    {context}
    QUESTION:
    {question}
    Answer with:
    1. Root Cause
    2. Fix Steps
    3. Commands
    4. Prevention"""
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "phi3:latest",
            "prompt": prompt,
            "stream": True
        },
        timeout=120
    )
    full_response = ""
    for line in response.iter_lines():
        if line:
            try:
                data = json.loads(line.decode('utf-8'))
                if 'response' in data:
                    full_response += data['response']
                if data.get('done', False):
                    break
            except:
                continue
    return full_response

if __name__ == "__main__":
    question = "my pod got killed due to memory"
    answer = ask_bot(question)
    print("\n--- BOT ANSWER ---")
    print(answer)
    print("------------------")