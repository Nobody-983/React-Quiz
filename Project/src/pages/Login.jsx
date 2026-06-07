import { Link } from "react-router-dom"

export function Login({error,login,handleinput,handlesubmit}) {
    
    
    
    return (
        <form onSubmit={handlesubmit}>
            <p>{ error }</p>
            <div>

            <label>
                Email:
                    <input
                        type="text"
                        name="email"
                        onChange={handleinput}
                    value={login.email}
                />
            </label>
            </div>
            <div>

            <label>
                password:
                    <input type="password" name="password"
                        value={login.password}
                        onChange={handleinput}
                    />
            </label>
            </div>
            <div>
                <button>Login</button>
                <Link to="/signup" >
                    <button type="button">Dont have an account</button>
                    </Link>
            </div>
            </form>
   ) 
}