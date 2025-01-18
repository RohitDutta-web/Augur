import { useSelector, useDispatch } from "react-redux"
import { ytdAvg, forecast, lastMonthDetails } from "../lib/slices/uiTask.slice"


export default function SideBar() {
  const sideBar = useSelector((state) => state.sideBar.open)
  const dispatch = useDispatch()

  

  return (
    <>
      {sideBar ? <div className="shadow-2xl ml-2 h-auto flex flex-col justify-around max-h-screen m-2 w-60">
        <div className="w-full h-1/3 flex flex-col mb-28">
          <p className="font-bold text-center mt-3 mb-3">Distributor details</p>
          <p className="ml-2 mb-1 font-bold">Name : <span className="font-normal"> Rohit Dutta</span></p>
          <p className="ml-2 font-bold">ID : <span className="font-normal">Rohit78658</span></p>
        </div>
        <p className=" text-center cursor-pointer mb-5 font-bold border-2 m-2 border-zinc-400  rounded" onClick={() => dispatch(lastMonthDetails())}>Last month shipment details</p>
        <p className="text-center cursor-pointer mb-5 font-bold border-2 m-2 border-zinc-400  rounded" onClick={() => dispatch(forecast())}>upcoming quantity forecast</p>
        <p className="rounded text-center cursor-pointer  mb-5 font-bold border-2 m-2 border-zinc-400 " onClick={() => dispatch(ytdAvg())}>Monthly goods shipment details</p>
      </div> : null}
    </>
  )
}
