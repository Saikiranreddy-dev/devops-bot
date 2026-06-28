from tinydb import TinyDB, Query
import os
db = TinyDB('C:/Users/SHASHI KIRAN/DevopsBot/devops-bot/database/runbooks.json')

# Read runbooks
runbooks_path = "C:/Users/SHASHI KIRAN/DevopsBot/devops-bot/runbooks"
files = os.listdir(runbooks_path)

def search_runbooks(question):
    question_words=question.lower().split()
    results = []
    for item in db.all():
        content = item['content'].lower()
        score=0
        for word in question_words:
            if word in content:
                score += 1
        if score>0:
            results.append({
                "filename":item['filename'],
                "content":item['content'],
                "score":score
            })
    results.sort(key=lambda x:x['score'],reverse=True)

    return results[:3]


# question="my pod got killed duw to memory"
# results=search_runbooks(question)
# print(results)
# if results:
#     print(f"Top {len(results)} results for question: '{question}'")
#     for r in results:
#         print(f"Filename: {r['filename']}, Score: {r['score']}")
#         print(f"Content: {r['content'][:200]}...")  # Print first 200 characters of content