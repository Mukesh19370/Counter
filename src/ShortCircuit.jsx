import { useState } from "react";





function ShortCircuit() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [user, setUser] = useState("");
  return (
    <section>
      <h1>Welcome to the ShortCircuit Evaluation !</h1>

      {/* conditional rendering using short circuit evaluation */}
      {isLoggedIn && <p>You are logged in!</p>}

      {user ? `Hello ${user}` : "Plz Log in!"}

      <div style={{ display: "flex", gap: "20px" }}>
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          Toggle Login Switch
        </button>
        <button onClick={() => setUser("Mukesh Gupta")}>Set User</button>
        <button onClick={() => setUser("")}>Clear User</button>
      </div>
    </section>
  );
}
export default ShortCircuit;
