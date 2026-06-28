import { useState } from 'react'

function App() {
  const[messages,setMessages]=useState([])
  const[question,setQuestion]=useState("")
  const[loading,setLoading]=useState(false)

  const sendmessage= async()=>{
    if(!question.trim()) return
    const userMessage={role:"user",text:question}
    setMessages(prev=>[...prev,userMessage])
    setQuestion("")
    setLoading(true)
    try{
      const response=await fetch("/chat",{
        method:"POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({question:question})
      })
      const data=response.json()
      const bot_message={role:"bot", text:data.answer}
      setMessages(prev=>[...prev,bot_message])
    }catch (error){
      const errorMessage={role:"bot",text:error.messages}
      setMessages(prev=>[...prev,errorMessage])
    }
    setLoading(false)
  }
  const handleKeyPress =(e) =>{
    if(e.key ==="Enter") sendmessage()
  }

  return (
    <>
      <div style={styles.conatiner}>
        <div style={styles.header}>
          <h1 style={styles.title}>Devops Bot</h1>
          <p style={styles.subtitle}>Ask me anything about Kubernetes,CI/CD,Linux</p>
        </div>
      </div>
      <div style={styles.chatBox}>
        {messages.length ===0 &&(<div>Ask a question to get started ...</div>)}
        {messages.map((msg,index)=>(<div key={index} style={msg.role==="user"?styles.userMsg:styles.botMsg}>
          <strong>{msg.role==="user"?"You":"Bot"}</strong>
          <p>{msg.text}</p>
        </div>))}
        {loading &&(
          <div style={styles.botMsg}>
            <strong>Bot:</strong>
            <p style={styles.msgText}>Thinking...</p>
          </div>
        )}
        <div style={styles.inputRow}>
          <input 
            style={styles.input}
            type="text"
            value={question}
            onChange={e=>setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your DevOps question ..."
          
          />
          <button
          style={styles.button}
          onClick={sendmessage}
          disabled={loading}
          >{loading?"...":"send"}</button>
        </div>
      </div>

    </>
  )
}

const styles={
  conatiner:{
    maxWidth:"800px",
    margin: "0 auto",
    padding: "20px",
    fontFamily:"Arial,sans-serif"

  },
  header:{
    textAlign:"center",
    marginBottom:"20px"
  },
  title:{
    fontSize:"28px",
    color:"#1f5555"
  },
  subtitle:{
    color: "#666",
    fontSize:"14px"
  },
  chatBox:{
    border:"1px solid #ddd",
    borderRadius:"8px",
    padding: "20px",
    height: "500px",
    overflowY:"auto",
    marginBottom: "16px",
    backgroundColor:"#f9f9f9"
  },
  placeholder: {
    textAlign:"center",
    color:"#aaa",
    marginTop:"200px"
  },
  userMsg:{
    backgroundColor:"#e3f2fd",
    padding:"10px 14px",
    borderRadius:"8px",
    marginBottom:"10px",
    textAlign:"right"
  },
  botMsg:{
    backgroundColor:"#fff",
    border:"1px solid #eee",
    padding:"10px 14px",
    borderRadius:"8px",
    marginBottom:"10px",
  },
  msgText:{
    margin:"4px 0 0",
    whiteSpace:"pre-wrap",
    lineHeight:"1.6"
  },
  inputRow:{
    display: "flex",
     gap:"10px"
  },
  input:{
    flex:1,
    padding:"12px",
    borderRadius:"8px",
    border:"1px solid #ddd",
    fontSize:"14px"

  },
  button:{
    padding: "12px 12px",
    backgroundColor:"#1a1a2e",
    color:"white",
    border:"none",
    borderRadius: "8px",
    fontSize:"14px",
    cursor:"pointer"
  }


}

export default App
