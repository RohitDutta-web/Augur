import { CgMenuGridO } from "react-icons/cg";
import { useDispatch } from "react-redux";
import { openSideBar } from "../lib/slices/uiTask.slice";

export default function Nav() {
  const dispatch = useDispatch();
  return (
    <>
      <div className="w-full max-w-screen text-4xl cursor-pointer pt-2 pb-2 pl-2 ">
        <CgMenuGridO onClick={() => dispatch(openSideBar())} />
      </div>
    </>
  )
}
