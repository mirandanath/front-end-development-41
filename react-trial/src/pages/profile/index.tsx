import style from "./profile.module.css";
import { Link } from "react-router";
export default function ContactMe() {
  return (
    <>
      <h1 className={`${style.font} ${style.background}`}>My Profile</h1>
      <Link to="/">Back to Landing Page</Link>
    </>
  );
}
