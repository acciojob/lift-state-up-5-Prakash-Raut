
import React from "react";
import './../styles/App.css';
import { useState } from "react";

function ParentComponent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <ChildComponent isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
  )
}

function ChildComponent( {isLoggedIn, setIsLoggedIn} ) {

  if (isLoggedIn) {
    return (
      <div>
        <p>You are logged in</p>
      </div>
    )
  }

  return (
    <div>
      <label htmlFor="username">Username</label>
      <input type="text" placeholder="Enter your username" id="username" />
      <label htmlFor="password">Password</label>
      <input type="password" placeholder="Enter your password" id="password" />
      <button onClick={() => setIsLoggedIn(true)}>Login</button>
    </div>
  )
}


const App = () => {
  return (
    <div>
        {/* Do not remove the main div */}
      <ParentComponent />
    </div>
  )
}

export default App
