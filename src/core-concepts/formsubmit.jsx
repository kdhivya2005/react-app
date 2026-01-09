import { useState } from "react";

export default function SimpleForm() {
  const [form, setform] = useState({
    username: "",
    useremail: ""
  });

  function updatedform(event) {
    event.preventDefault();

    const myname = event.target.elements.username.value;
    const myemail = event.target.elements.useremail.value;

    setform({
      username: myname,
      useremail: myemail
    });
  }

  return (
    <>
      <h1>My form</h1>

      <form onSubmit={updatedform}>
        <input type="text" name="username" placeholder="Enter your name:" /> <br /><br />
        <input type="email" name="useremail" placeholder="Enter your email:" /> <br /><br />
        <button type="submit">Submit</button>
      </form>

      <h2>Form Data Output</h2>
      <p>Username: {form.username}</p>
      <p>Email: {form.useremail}</p>
    </>
    );
}