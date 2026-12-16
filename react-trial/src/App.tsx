import { Link } from "react-router";

function LandingPage() {
  return (
    <>
      <h1>Landing Page</h1>
      <Link to="/profile">My Profile</Link>
      <Link to="/contactme">Contact Me</Link>
    </>
  );
}

export default LandingPage;
