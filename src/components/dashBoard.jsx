import Nav from "./nav"
import SideBar from "./sideBar"
import Metrics from "./metrics"

export default function DashBoard() {
  return (
    <>
      <Nav/>
      <div className="flex">
      <SideBar />
      <Metrics/>
      </div>
    </>
  )
}
