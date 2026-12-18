import { Link } from "react-router";
import { PiMoonFill, PiXLight } from "react-icons/pi";
import { CiLocationOn } from "react-icons/ci";
import { LuDot } from "react-icons/lu";
import { toast, ToastContainer } from "react-toastify";
import { useRef, useState } from "react";

interface Todos {
  todo: string;
  location: string;
  date: string;
}

export default function TodosPage() {
  const inputTodo = useRef<HTMLInputElement>(null);
  const inputLocation = useRef<HTMLInputElement>(null);
  const inputDate = useRef<HTMLInputElement>(null);
  const [todos, setTodos] = useState<Todos[]>([]);

  const handleAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const todo = inputTodo?.current?.value ?? "";
    const location = inputLocation?.current?.value ?? "";
    const date = inputDate?.current?.value ?? "";
    // Cek apakah ada yang duplicate
    let todoExist = false;
    todos?.forEach((item) => {
      if (item?.todo === todo && item?.date === date) todoExist = true;
    });

    if (todoExist) {
      toast.error("Todo sudah terbuat");
      return;
    }

    //Update object jika TIDAK ada yang duplicate
    setTodos((prev) => [...prev, { todo, location, date }]);
  };

  return (
    <>
      <ToastContainer />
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
          <fieldset className="fieldset bg-white border-base-300 rounded-box border p-4 w-[327px]">
            <input
              ref={inputTodo}
              type="text"
              className="input"
              placeholder="Task"
            />
            <input
              ref={inputLocation}
              type="text"
              className="input"
              placeholder="Location"
            />
            <input
              ref={inputDate}
              type="date"
              className="input"
              placeholder="Date"
            />
            <button className="btn bg-purple-950 text-white mt-4">
              Add Todo
            </button>
          </fieldset>
        </form>
        {/* Kalau bentuknya checkbox bulat */}
        {/* 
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
         */}
        {/* To-do-list */}
        <div className="shadow-xl w-[327px] mb-[16px] ">
          {todos?.map((item, index) => {
            return (
              <div className="border-0 border-b border-[#E3E4F1]">
                <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-[327px] h-[48px] flex items-center px-[20px]">
                  <input
                    type="checkbox"
                    className="peer checkbox rounded-full border-[#E3E4F1] bg-white checked:bg-linear-to-r from-[#5596FF] to-[#AC2DEB] checked:text-white "
                  />
                  <div className="peer-checked:line-through peer-checked:text-[#D1D2DA]">
                    <p className="font-bold text-[14px]">{item.todo}</p>
                    <div className="flex items-center align-middle">
                      <CiLocationOn className="text-[12px]" />
                      <p>{item.location}</p>
                      <LuDot />
                      <p>{item.date}</p>
                    </div>
                  </div>
                  {/* Remove Button */}
                  <button className="btn text-gray-400 bg-white border-none ml-auto">
                    <PiXLight className="text-[20px]" />
                  </button>
                </fieldset>
              </div>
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
