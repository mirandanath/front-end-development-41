import { Link } from "react-router";
import bg from "./background.png";

function ToDoList() {
  return (
    <>
      <div
        className="absolute inset-x-0 top-0 h-[200px] bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>
      <div className="absolute inset-x-0 top-0 h-[200px] bg-linear-to-r from-[#5596FF] to-[#AC2DEB] opacity-75"></div>

      <div className="px-[26px] py-[48px]">
        <span>TODO</span>
      </div>

      <input type="radio" name="radio-1" className="radio" />
    </>
  );
}

export default ToDoList;
