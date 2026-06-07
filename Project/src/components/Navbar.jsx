import {NavLink,useNavigate} from "react-router-dom" 

export function Nav({logout}) {
    const navigate = useNavigate()
    function active({isActive}) {
        
        
        return isActive
            ? "text-blue-500 font-bold"
            : "text-gray-500"
     
    }
    return (
        

        <nav className="top">
        <NavLink className={active} to="/dashboard">Dashboard</NavLink>
        <NavLink className={active} to="/todo">Todolist</NavLink>
            <NavLink className={active} to="/notes">Notes</NavLink>
            <NavLink className={active} to="/calculator">Calculator</NavLink>
            <NavLink className={active} to="/quiz">Quiz</NavLink>
        <button onClick={logout} className={active} to="/">Logout</button>
            
            
            </nav>
            
        
    )
}