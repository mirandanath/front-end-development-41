import { Link } from "react-router";
import { PiMoonFill } from "react-icons/pi";

function ToDoList() {
  return (
    <>
      {/* Header */}
      <div className="bg-[url(background.png)] absolute inset-x-0 top-0 w-[375px] h-[200px] bg-cover bg-center"></div>
      <div className="absolute inset-x-0 top-0 w-[375px] h-[200px] bg-linear-to-r from-[#5596FF] to-[#AC2DEB] opacity-75"></div>
      {/* Card */}
      <div className="font-sans relative px-[24px] ">
        {/* Title */}
        <div className="text-[20px] font-bold tracking-[5px] text-white mt-[48px] mb-[40px] flex items-center justify-between w-[325px]">
          <span>TODO</span>
          <PiMoonFill className="text-4xl" />
        </div>
        {/* To-do-list Input */}
        <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px] mb-[16px] ">
          <input
            type="checkbox"
            defaultChecked
            className="checkbox rounded-full"
          />
          <input
            type="text"
            className="text-[12px] w-[227px]"
            placeholder="Create a new todo…"
          />
        </fieldset>
        {/* To-do-list */}
        <div className="shadow-xl  w-[327px] mb-[16px]">
          {/* To-do-list 1*/}
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
            <input
              type="checkbox"
              defaultChecked
              className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
            />
            <span className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
              {"Complete online JavaScript course"}
            </span>
            <button className="btn bg-white border-none">X</button>
          </fieldset>
          {/* To-do-list 2*/}
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
            <input
              type="checkbox"
              defaultChecked
              className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
            />
            <span className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
              {"Jog around the park 3x"}
            </span>
            <button className="btn bg-white border-none">X</button>
          </fieldset>
          {/* To-do-list 3 */}
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
            <input
              type="checkbox"
              defaultChecked
              className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
            />
            <span className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
              {"10 minutes meditation"}
            </span>
            <button className="btn bg-white border-none">X</button>
          </fieldset>
          {/* To-do-list 4 */}
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
            <input
              type="checkbox"
              defaultChecked
              className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
            />
            <span className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
              {"Read for 1 hour"}
            </span>
            <button className="btn bg-white border-none">X</button>
          </fieldset>
          {/* To-do-list 5 */}
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
            <input
              type="checkbox"
              defaultChecked
              className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
            />
            <span className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
              {"Pick up groceries"}
            </span>
            <button className="btn bg-white border-none ">X</button>
          </fieldset>
          {/* To-do-list 6 */}
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
            <input
              type="checkbox"
              defaultChecked
              className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
            />
            <span className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
              {"Complete Todo App on Frontend Mentor"}
            </span>
            <button className="btn bg-white border-none text-[#494C6B]">
              X
            </button>
          </fieldset>
        </div>
        {/* Status */}
        <div className="flex items-center justify-around w-[327px] h-[48px] text-[14px] bg-white shadow-xl">
          <Link to="/">All</Link>
          <Link to="/">Active</Link>
          <Link to="/">Completed</Link>
        </div>
      </div>
    </>
  );
}

export default ToDoList;
