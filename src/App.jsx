import React, { useEffect, useState } from "react";
import child from "./components/child";


function App() {
  const [users, setUsers] = useState([]);
  const name="gurpreet"
  const age=20

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1> parent component</h1>
          <child name={name} age={age}></child>
      

      
      <h1>User List</h1>

      {users.map((user) => (
        <div key={user.id}>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>

          
        </div>
      ))}
    </div>
  );
}

export default App



















