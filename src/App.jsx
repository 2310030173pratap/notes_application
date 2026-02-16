import Home from "./pages/Home"
import Login from "./pages/Login"
import "./App.css"
import {
  BrowserRouter as Router,
  Routers,
  Route
}from 'react-router-dom'


const App = () => {
  return (
    //npm i react-router-dom
  <Router>
    <Router>
     <Route path="/" element={<Home/>} />
     <Route path="/login" element={<Login/>} />
    </Router>
  </Router>
  )
}

export default App