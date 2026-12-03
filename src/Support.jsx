
import { useState } from "react";

function Support() {

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  let sendlogindetails = async (e) => {

    e.preventDefault();

    try {

      let response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',

        headers: {
          "Content-Type": 'application/json'
        },

        body: JSON.stringify({ email, password })
      });

      let finalresponse = await response.json();

      alert(finalresponse.msg);

      if (response.ok && finalresponse.token) {
        localStorage.setItem("token", finalresponse.token);
      }

      console.log(finalresponse);

    }
    catch (error) {

      console.log(error);
      alert("Server connection failed");

    }
  };

  return (

    <>
      <form
        onSubmit={sendlogindetails}
        style={{ textAlign: "center" }}
      >

        <h2>Login Form</h2>

        <input
          onChange={(e) => setemail(e.target.value)}
          placeholder="Email"
          type="email"
          required
        />

        <br /><br />

        <input
          onChange={(e) => setpassword(e.target.value)}
          placeholder="Password"
          type="password"
          required
        />

        <br /><br />

        <button type="submit">
          LOGIN
        </button>

      </form>
    </>

  );
}

export default Support;
