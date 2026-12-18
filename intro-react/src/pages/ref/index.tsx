import { useRef } from "react";
import { useState } from "react";

export default function RefPage() {
  const inputUsername = useRef<HTMLInputElement>(null);
  const inputPassword = useRef<HTMLInputElement>(null);
  const [name, setName] = useState<string>("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault(); // Untuk menghindari refresh halaman saat form disubmit
    console.log(">>>");
    console.log(inputUsername?.current?.value);
    console.log(inputPassword?.current?.value);
    const name = inputUsername?.current?.value ?? "";
    setName(name);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-gray-900">Hello {name}!</h1>;
        <input
          ref={inputUsername}
          type="text"
          placeholder="username"
          className="input"
        />
        <input
          ref={inputPassword}
          type="password"
          placeholder="password"
          className="input"
        />
        <button type="submit" className="btn bg-green-500">
          Submit
        </button>
      </form>
      <div className="absolute bottom-0 left-0">
        <a href="/">Back to Main Menu</a>
      </div>
    </>
  );
}
