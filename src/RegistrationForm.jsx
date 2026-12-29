import { useState } from "react";

function RegistrationForm() {
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    phonenumber: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    console.log(user);
    setUser({
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      phonenumber: "",
    });
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <div>
        <h1>Register</h1>
        <p>Fill your data and register</p>
        <label>
          <b>First Name</b>
        </label>
        <br />
        <input
          type="name"
          name="firstname"
          onChange={handleInputChange}
          value={user.firstname}
          required
        />
        <br />

        <label>
          <b>Last Name</b>
        </label>
        <br />
        <input
          type="text"
          name="lastname"
          onChange={handleInputChange}
          value={user.lastname}
          required
        />
        <br />

        <label>
          <b>Email</b>
        </label>
        <br />
        <input
          type="email"
          name="email"
          onChange={handleInputChange}
          value={user.email}
          required
        />
        <br />

        <label>
          <b>Password</b>
        </label>
        <br />
        <input
          type="password"
          name="password"
          onChange={handleInputChange}
          value={user.password}
          required
        />
        <br />
        <label>
          <b>Phone Number</b>
        </label>
        <br />
        <input
          type="number"
          name="phonenumber"
          onChange={handleInputChange}
          value={user.phonenumber}
          required
        />
        <br />
        <button type="submit">Register</button>
      </div>
    </form>
  );
}

export default RegistrationForm;