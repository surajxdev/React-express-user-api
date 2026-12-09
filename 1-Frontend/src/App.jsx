import { useState } from "react";
import axios from "axios";

function App() {
  const [userId, setUserId] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const getUser = () => {
    axios
      .get(`/api/User/${userId}`)
      .then((res) => setSelectedUser(res.data))
      .catch((err) => {
        console.log("Error:", err);
        setSelectedUser(null);
      });
  };

  return (
    <>
      <h1>Get user!!</h1>

      <input
        type="number"
        placeholder="Enter id (1-3)"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />
      <button onClick={getUser}>Get User !!!</button>

      {selectedUser && (
        <div>
          <p>Name: {selectedUser.name}</p>
          <p>Age: {selectedUser.age}</p>
        </div>
      )}
    </>
  );
}

export default App;