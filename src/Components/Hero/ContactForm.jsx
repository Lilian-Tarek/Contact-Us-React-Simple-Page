import { FaMessage } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import Button from "./Button";
import styles from "./ContactForm.module.css";
import { useState } from "react";

function Hero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setName(e.target[0].value);
    setEmail(e.target[1].value);
    setText(e.target[2].value);
    
  };
  return (
    <>
      <div className="d-flex justify-content-between">
        <Button text="Via Support Chat" icon=<FaMessage className="me-3" /> />
        <Button text="  Via Call" icon=<IoCall className="me-3 fs-4" /> />
      </div>
      <Button
        isoutline="true"
        text="  Via Email Form "
        icon=<MdEmail className="me-3 fs-4" />
      />
      <form
        className="d-flex justify-content-center align-items-center flex-column w-100"
        onSubmit={onSubmit}
      >
        <div className="position-relative w-100 text-center">
          <label htmlFor="name" className="position-absolute bg-white">
            Name
          </label>
          <input
            type="text"
            name="name"
            className={` ${styles.input} ${styles["h-40"]} my-2 ${styles["w-95"]}`}
          />
        </div>
        <div className="position-relative w-100 text-center">
          <label htmlFor="email" className="position-absolute bg-white">
            Email
          </label>
          <input
            type="email"
            name="email"
            className={` ${styles.input} ${styles["h-40"]} my-2 ${styles["w-95"]}`}
          />
        </div>
        <div className="position-relative w-100 text-center">
          <label htmlFor="text" className="position-absolute bg-white">
            Text
          </label>
          <textarea
            name="text"
            className={` ${styles.input} my-2 ${styles["w-95"]}`}
            rows="10"
          />
        </div>
        <div className={`submit text-end ${styles["w-95"]}`}>
          <Button text="Submit" />
        </div>
        <div className="fw-bold my-4">
          {`Welcome :${name} Your email is: ${email} and your notice is :${text}`}
        </div>
      </form> 
    </>
  );
}
export default Hero;
