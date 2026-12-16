import { Link } from "react-router";

function HomePage() {
  return (
    <>
      <h1>Home Page</h1>
      <Link to="/register">Register</Link>
      <Link to="/profile">My Profile</Link>
    </>
  );
}

export default HomePage;
