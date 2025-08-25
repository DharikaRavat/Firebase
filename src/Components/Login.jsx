import React, { useState } from "react";
import { auth } from "../firebase/firebase";
import GoogleButton from "react-google-button";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    alert(' login sucsees fully')
    window.location.href = "/Addproduct";
  
    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => console.log(err));
    localStorage.setItem("token", "true");
  }

  return (
    <div>
      <h3>Login Page</h3>

      <form onSubmit={handleSubmit} className="navbar1">

        <input type="text" value={email} placeholder='Email' onChange={(e) => setEmail(e.target.value)} />
        <input type="text" value={password} placeholder='Password' onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Submit</button>

      </form>

    </div>
  )
};

export default Login;
