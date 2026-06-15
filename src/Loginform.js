import React , {useState} from 'react'
import { useNavigate } from 'react-router-dom';


export default function Loginform() {
    const [isLogin , setIsLogin] = useState(true);
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [registeredUser , setRegisteredUser] = useState(null);
    const navigate = useNavigate();
    


    const handlelogin = () => {
        if (!registeredUser) {
            alert("Please Create account first");
            return;
        } 

        if (email === registeredUser.email && password === registeredUser.password){
            alert("Login successfully");
            navigate("/dashboard");

           
        } else {
            alert("Invalid email or password");
     
        }

    };

    const handlesignup = () => {

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        } 
         
        setRegisteredUser({email,password});

        alert("Account created successfully") ;

        setEmail("");
        setPassword("");
        setConfirmPassword("");

        setIsLogin(true);

        };

  return (

    <div className='container'>
      <div className='form-container'>
       <div className='form-toggle'>
         <button className= {isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}> Login </button>
        <button className={!isLogin ? 'active' : ""}  onClick={() => setIsLogin(false)}> SignUp </button>
       </div>

       {isLogin ? <>
       <div className='form'>
         <h1>Login Form</h1>
         <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email'/>
         <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password'/>
         <a>Forgot Password?</a>
         <button onClick={handlelogin}>Login</button>
         <p>Don't have an account <a href="#" onClick={() => setIsLogin(false)}>SignUp</a></p>
       </div>
       </> : 
       <>
       <div className='form'>
        <h1>SignUp Form</h1>
         <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email'/>
         <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password'/>
         <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder='Confirm Password'/>
         <button onClick={handlesignup}>SignUp</button>
       </div>
       </>}

      </div>
    </div>
  )
}
