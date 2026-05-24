import "./App.css"
import { Editor } from "@monaco-editor/react"
import { MonacoBinding } from "y-monaco"
import { useRef ,useMemo ,useState, useEffect} from "react"
import * as Y from 'yjs'
import {SocketIOProvider} from 'y-socket.io'

function App() {

  const [editor, setEditor] = useState(null)

  const [username,setUsername]=useState(()=>{
    return new URLSearchParams(window.location.search).get("username") || ""
  });
  const [isJoined, setIsJoined] = useState(()=>{
    return !!new URLSearchParams(window.location.search).get("username")
  })

  const [users,setUsers]=useState([]);



  const ydoc=useMemo(()=>new Y.Doc(),[]) //ydoc-> jitne bhi code hoga wo iss single doc object ke form me store hoga,  its a datastructure used by yjs , jobhi code wohoga frontend me wo ydoc me store hoga aur jobhi code me change hoga wo baaki users ko shoe hoga (YDOC IS LIKE A NODEBOOK)
  const yText=useMemo(()=>ydoc.getText("monaco"),[ydoc])  //YTEXT IS LIKE A PAGE IN THAT NOTEBOOK YHA OE ACTUAL CODE LIKHA JAEGA


  const handleMount = (editorInstance) => {
    setEditor(editorInstance)
  }


  const handleJoin=(e)=>{
    e.preventDefault()
     if (username.trim() !== "") {
    setIsJoined(true)
  }
  window.history.pushState({},"","?username="+e.target.username.value) //params me username push krdiye
  
  }


  useEffect(() => {
    if (username && editor) {
      const provider = new SocketIOProvider("/", "monaco", ydoc, {
        autoConnect: true
      })

      // Correctly set the local state for awareness
      provider.awareness.setLocalState({ user: { username } })

      const handleAwarenessChange = () => {
        const states = Array.from(provider.awareness.getStates().values())  //JITNE BHI USER HAI UNKO HUM STATE MANKE CHAL RHE HAI EK USER MTLB EK STATE
        const connectedUsers = states
          .filter(state => state.user && state.user.username)
          .map(state => state.user)
        setUsers(connectedUsers)
      }

      provider.awareness.on("change", handleAwarenessChange)

      const monacoBinding = new MonacoBinding(
        yText,
        editor.getModel(),
        new Set([editor]),
        provider.awareness
      )

      return () => {
        monacoBinding.destroy()
        provider.disconnect()
      }
    }
  }, [editor, username, ydoc, yText])
  

  if(!isJoined){
    return (
      <main className="h-screen w-full bg-gray-950 flex gap-4 p-4 items-center justify-center">

        <form
        onSubmit={handleJoin}
         className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your username"
            className="p-2 rounded-md bg-gray-800 text-white "
            value={username}
            name="username"
              onChange={(e) => setUsername(e.target.value)}
          />

          <button
          className="p-2 rounded-xl bg-gray-50 text-gray-950 font-bold cursor-pointer"

          >
            Join
          </button>
        </form>

      </main>
    )
  }

  return (
   <main className="h-screen w-full bg-gray-950 flex gap-4 p-4 ">

   <aside className="h-full w-[20%] bg-gray-300 rounded-md">

   <h2 className="text-2xl font-bold p-4 border-b border-gray-500">Users</h2>
    <ul className="p-4">
    {
      users.map((user,index)=>(
        <li key={index} className="p-2 bg-gray-400 text-black rounded-2xl mb-2">{user.username}</li>
      ))
    }

    </ul>
   </aside>

   <section className="w-[80%] bg-gray-700 rounded-md ">

   <Editor
   height="100%"
   defaultLanguage="javascript"
   defaultValue="//some comment"
   theme="vs-dark"
   onMount={handleMount}

   />

   </section>

   </main>
  )
}

export default App
