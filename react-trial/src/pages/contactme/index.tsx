import style from "./contactme.module.css";
import { Link } from "react-router";
export default function ContactMe() {
  return (
    <>
      <h1 className={`${style.font} ${style.background}`}>Contact Me</h1>
      <Link to="/">Back to Landing Page</Link>
    </>
  );
}
