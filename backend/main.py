from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from chat import ask_bot

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

class ChatRequest(BaseModel):
    question:str
class ChatResponse(BaseModel):
    answer:str

@app.post("/chat",response_model=ChatResponse)
def chat(request: ChatRequest):
    answer=ask_bot(request.question)
    print(f"Answer from bot:{answer[:100]}")
    return ChatResponse(answer=answer)

@app.get("/")
def root():
    return {"Status":"DevOps bot is running"}