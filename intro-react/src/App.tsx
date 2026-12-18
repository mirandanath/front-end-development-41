import { Link } from "react-router";

function HomePage() {
  return (
    <>
      <h1 className="font-bold">React Hooks</h1>
      <div className="grid grid-cols-1">
        <Link to="/state">State</Link>
        <Link to="/ref">Ref</Link>
      </div>
    </>
  );
}

export default HomePage;
