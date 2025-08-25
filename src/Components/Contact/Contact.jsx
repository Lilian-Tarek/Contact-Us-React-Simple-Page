import styles from './Contact.module.css'
function Contact()
{
    return (
      <>
        <div className="container py-5">
          <h1 className="fw-bold">CONTACT US</h1>
          <p className={`${styles.gray} fw-medium ${styles['w-90']}`}>
            LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
            WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT , YOU CAN
            REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
            EMAIL, OR SOCIAL MEDIA.
          </p>
        </div>
      </>
    );
}
export default Contact;