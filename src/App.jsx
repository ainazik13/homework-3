import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom"
import Home from "./pages/Home.jsx"
import Posts from "./pages/Posts.jsx"
import Users from "./pages/Users.jsx"
import './App.css'

function App() {
 return(
     <Router>
      <div style={{padding:'16px'}}>
       <nav style={{marginBottom:'16px'}}>
        <Link to="/">Главная</Link>
        <Link to="/users">Пользователи</Link>
       </nav>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/users" element={<Users />}/>
        <Route path="/posts/:id" element={<Posts />}/>
       </Routes>
      </div>
     </Router>
 )
}

export default App
