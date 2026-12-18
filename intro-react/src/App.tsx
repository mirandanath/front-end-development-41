import { Link } from "react-router";
import { PiMoonFill, PiXLight } from "react-icons/pi";
import { useRef, useState } from "react";

export default function TodosPage() {
  const inputTodo = useRef<HTMLInputElement>(null);
  const [todos, setTodos] = useState<string[]>([]);

  const handleAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const todo = inputTodo?.current?.value ?? "";
    setTodos((prev) => [...prev, todo]);
  };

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
        <form onSubmit={handleAddTodo}>
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px] mb-[16px] ">
            <input type="checkbox" className="checkbox rounded-full" />
            <input
              ref={inputTodo}
              type="text"
              className="text-[12px] w-[227px]"
              placeholder="Create a new todo…"
            />
          </fieldset>
        </form>
        {/* To-do-list */}
        <div className="shadow-xl  w-[327px] mb-[16px]">
          {todos?.map((todo, index) => {
            return (
              <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
                <input
                  type="checkbox"
                  className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
                />
                <span className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
                  {todo}
                </span>
                <button className="btn text-[#D8D8D8] bg-white border-none ml-auto">
                  <PiXLight className="text-lg" />
                </button>
              </fieldset>
            );
          })}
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
