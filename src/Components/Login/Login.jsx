import React, { useState } from 'react';
import { Link } from 'react-router';

const Login = () => {

    const [password, setPassword] = useState("");
  const [passwordStartTime, setPasswordStartTime] = useState(null);
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("red");

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);

    if (!passwordStartTime) {
      setPasswordStartTime(Date.now());
      setMessage(""); // Clear previous messages
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!password) {
      setMessage("Please enter a password!");
      setMessageColor("red");
      return;
    }

    const passwordEndTime = Date.now();
    const typingDuration = passwordEndTime - passwordStartTime;

    if (typingDuration < 2000) {
      setMessage("Wrong Password! (You typed it suspiciously fast 😏)");
      setMessageColor("red");
    } else {
      setMessage("Login successful! ✅");
      setMessageColor("green");
    }

    // Reset for next try
    setPasswordStartTime(null);
    setPassword("");
  };

    return (
        <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
               <h1 className="text-3xl font-bold">Login Now!</h1>
             <div className="card-body">
               <form onSubmit={handleSubmit}>
                   <fieldset className="fieldset">
                 <label className="label">Email</label>
                 <input type="email" name="email" className="input" placeholder="Email" />
                 <label className="label">Password</label>
                 <input type="password" name="password"  className="input" placeholder="Password"  value={password}
              onChange={handlePasswordChange}
              required />
              <div><a className="link link-hover">Forgot password?</a></div>
                 <button  type="submit" className="btn btn-neutral mt-4">Login</button>
               </fieldset>
               </form>
               {message && (
          <p className={`mt-4 text-center`} style={{ color: messageColor }}>
            {message}
          </p>
        )}
        <p className="mt-4 text-center">
          New to this website?? Please{" "}
          <Link
            className="text-blue-400 hover:text-blue-800"
            to="/register"
          >
            Register
          </Link>
        </p>
             </div>
           </div>
    );
};

export default Login;