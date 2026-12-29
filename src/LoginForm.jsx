//method 1 
 
 
 import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit=(event)=>{
    event.preventDefault();
    
    const loginData={
        email,password
    };
console.log(loginData);

setEmail("")
setPassword("")


  }

  return (
    <div>
        <form onSubmit={handleSubmit}>
      <h1>Login Form </h1>
      <h3>Welcome Back</h3>
      <div>
        <label htmlFor="">Email</label>
        <br />
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />

        <label htmlFor="">Password</label>
        <br />
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />

        <button type="submit">Login</button>
      </div>
      </form>
    </div>
  );
}
 export default LoginForm;








//method 2
//  function LoginForm(){


//   const[user,setUser]=useState({
//     email:"",
//     password:"",
//   });

//   const handleChange =(e) => {
//     const{name,value}=e.target;
//     setUser((prev)=>({...prev,[name]:value}));
//   };

//   const handleSubmit=(event)=>{
//     event.preventDefault();

//     setUser({
//         email:"",
//         password:""
//     })
//     console.log(user);
//   };
//     return(
//         <div>
//             <form onSubmit={handleSubmit} >
//             <h1>login Form</h1>
//             <p>welcome back</p>
//             <div>
//                 <label htmlFor="">email</label>
//                 <br />
//                 <input type="email" name="email"value={user.email} onChange={handleChange}/>
//                 <br />

//                 <label htmlFor="">Password</label>
//                 <br />
//                 <input type="password" name="password" value={user.password} onChange={handleChange} />
//                 <br />

//                 <button type="submit">Login</button>
//             </div>
//             </form>
//         </div>
//     );
// }
// export default LoginForm;


























