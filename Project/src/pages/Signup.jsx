import { Link } from "react-router-dom"

export function Signup({error,submit,handleChange,formData
}) {
    
    return (
        <form onSubmit={submit}>
            <p>{ error }</p>
            <div>
            <label>
                username:
                <input type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    />
                    {/* {  console.log(formData) } */}
            </label>

            </div>
            <div>
            <label>
                email:
                <input type="text" name="email" id=""
                 value={formData.email}
                    onChange={handleChange}
                />
            </label>

            </div>
            <div>

            <label>
                password:
                <input type="text" name="password" id=""
                 value={formData.password}
                    onChange={handleChange}/>
            </label>
            </div>
            <div>

            <label>
               confirm password:
                <input type="text" name="confirmPassword" id=""
                 value={formData.confirmPassword}
                    onChange={handleChange}/>
            </label>
            </div>
            <div>
                <button type="submit" onClick={submit}>submit</button>
                <Link to="//">
                
                <button>Already have account ?</button>
                </Link>
            </div>
        </form>
    )
}