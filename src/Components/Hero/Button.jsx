import styles from "./ContactForm.module.css";
function Button(props) {
  return (
    <>
      <button
        className={`btn ${
          props.isoutline ? "btn-outline-dark w-100 my-4" : "btn-dark"
        } ${styles["w-48"]}`}
      >
        {props.icon}
        {props.text}
      </button>
    </>
  );
}
export default Button;
