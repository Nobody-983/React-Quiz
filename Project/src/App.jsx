import { Dashboard } from './pages/Dashboard'
import {  Route,Routes } from 'react-router-dom'
import { Notes } from './pages/Notes'
import { Todo } from './pages/Todo'
import { Nav } from './components/Navbar'
import { Signup } from './pages/Signup'
import './app.css'
import { useState,useRef, useEffect } from 'react'
import { Login } from './pages/Login'
import { ProtectedRoute } from "./components/protectedRoutes"
import { useNavigate } from 'react-router-dom'
import { Logout } from './components/logout'
import { Calculator } from './pages/calculator'
import { Quiz } from './pages/quiz'
function App() {
  const [formData, setFormData] = useState({
  username: "",
  email: "",
  password: "",
  confirmPassword: ""
  })
  const [login, setLogin] = useState({
    email: "",
  password: ""
  })
  
  
    const navigate = useNavigate()
  
  const [error,setError] = useState("")
  function handleChange(e) {
    
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]:value
    }))
  }
  
  function submit(e) {
    e.preventDefault()
    if (!formData.email.includes("@")) {
      return setError("pls input email correctly")
    }
    if (formData.password.length < 8) {
      return setError("password is incomplete")
    }
    if (
      !formData.username.trim()
      || !formData.email.trim()
      || !formData.password.trim()
    ) {
      return setError("please input all fields")
    }
    if (
        
      formData.password !==
      formData.confirmPassword
    ) {
      return setError("password does not match")
    }
    
    const existingUsers = JSON.parse(localStorage.getItem("users")) || []
    const newUser = {
      username: formData.username,
      email: formData.email,
      password: formData.password
    }
    
    const updatedUsers = [...existingUsers, newUser]
 
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setError("welcome")
    navigate("/login")
  }

  function handleinput(e) {
    const {name, value} = e.target
    setLogin(prev => ({
      ...prev,
      [name]:value
    }))
  }

  function handlesubmit(e) {
     e.preventDefault()
    if (!login.email.includes("@")) {
      return setError("pls input email correctly")
    }
    if (login.password.length < 8) {
      return setError("password is incomplete")
    }
    if (
       !login.email.trim()
      || !login.password.trim()
    ) {
      return setError("please input all fields")
    }
   
    
    const existing = JSON.parse(localStorage.getItem("users")) || []
    
  const existingUsers =  existing.find((el) => {
      return el.email === login.email && el.password  === login.password
    })
    if (!existingUsers) {
    return  setError("account not found")
    }
    const exist = JSON.parse(localStorage.getItem("users")) || []
    
    const userExists = exist.find(
      (user) => user.email === formData.email
    )
    
    if (userExists) {
      return setError("User already exists")
    }
    setUser(existingUsers)
    localStorage.setItem("currentUser", JSON.stringify(existingUsers))
    navigate("/dashboard")
    setError("welcome" + " " + existingUsers.username)
  }
  

  

  const [list, setList] = useState(() => {
    const storedList = localStorage.getItem("list")
    return storedList ? JSON.parse(storedList) : []
  })
  const [note, setNote] = useState(() => {
    const storedNote = localStorage.getItem("note")
    return storedNote ? JSON.parse(storedNote) : []
  })
  let check = false

 
  
  useEffect(() => {
    localStorage.setItem("list",JSON.stringify(list))
  }, [list])

  useEffect(() => {
    localStorage.setItem("note",JSON.stringify(note))
  },[note])
  
  const inputRef = useRef(null)
  const [input, setInput] = useState("")
  function add() {
    if (!input.trim()) { return }
    if (input.length > 5) { return alert("words are too long") }


    setList(prev =>[...prev, {
      input,
      id: Date.now(),
      completed: check,
      date: new Date()
    }])
    setInput("")
    inputRef.current.focus()


  }
  function addNote() {
    if (!input.trim()) return
  
    if (input.length > 5) { return alert("words are too long") }
       setNote(prev =>[...prev, {
      input,
      id:Date.now()
    }])
    setInput("")
    inputRef.current.focus()
  }
  function del(id) {
    setList(prev=> prev.filter((el)=>el.id !== id))
  }
  function noteDel(id) {
    setNote(prev=> prev.filter((el)=>el.id !== id))
  }
  let box = list.filter((el) => el.completed === true)
  function toggle(id) {
  setList(prev =>
    prev.map(el =>
      el.id === id
        ? { ...el, completed: !el.completed }
        : el
    )
  )
  }
const [user, setUser] = useState(() => {
  return JSON.parse(localStorage.getItem("currentUser"))
})
  function logout() {
  localStorage.removeItem("currentUser")
  setUser(null)
  navigate("/")
  }
  const [display, setDisplay] = useState("")
  const [ans,setAns] = useState("")
 

 const questions = [
  {
    question: "What is typeof null?",
    options: {
      a: "null",
      b: "object",
      c: "undefined",
      d: "number"
    },
    answer: "b"
  },
  {
    question: "What is type of undefined?",
    options: {
      a: "null",
      b: "object",
      c: "undefined",
      d: "number"
    },
    answer: "c"
  },
  {
    question: "Which keyword is used to declare a constant?",
    options: {
      a: "var",
      b: "let",
      c: "const",
      d: "constant"
    },
    answer: "c"
  }
];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quiz] = useState(questions)
  const [score, setScore] = useState(0)
  const currentQuestion = quiz[currentIndex];

  return (
    <>
      
      {user && <Nav logout={logout} />}
      <Routes>
        <Route path='/quiz'
          element={
            <Quiz
            score={score}
              setScore={setScore}
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
              quiz={quiz}
              
            currentQuestion={currentQuestion}
            
            />
          }
        />
        <Route
          path='/'
          element={<Login
        error={error}
          handleinput={handleinput}
          handlesubmit={handlesubmit}
          login={login}
          />}
        />
        <Route path='/calculator' element={<Calculator
          display={display}
          setDisplay={setDisplay}
          ans={ans}
          setAns={ setAns } />} />
        <Route path='/signup' element={<Signup error={error}
          handleChange={handleChange} submit={submit}
          formData={formData}  />} />
        <Route 
              path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard
                list={list} box={box} />
            </ProtectedRoute>
          }
        />
        {/* <Route path='/' element={<Layout />}/> */}
        <Route path='/notes'
          element={
            <ProtectedRoute>
            <Notes setInput={setInput}
          input={input} inputRef={inputRef}
          add={addNote} del={noteDel} note={note}
        />
        </ProtectedRoute>}
        />
        <Route path='/todo' element={
          <ProtectedRoute>
          <Todo setInput={setInput}
          input={input} inputRef={inputRef}
          add={add} del={del} toggle={toggle}
              list={list} box={box} />
          </ProtectedRoute>
        }
        />
      </Routes>
    
    </>
  )
}

export default App
