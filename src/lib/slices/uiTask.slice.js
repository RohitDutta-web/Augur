import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  open: false,
  metric: "ytd average" ,
}

const uiSlice = createSlice({
  name: "sideBar",
  initialState,
  reducers: {
    openSideBar(state) {
      state.open = !state.open;
    },
    
    ytdAvg(state) {
      state.metric = "ytd average";
     },
    forecast(state) { state.metric = "forecast" },
    lastMonthDetails(state){ state.metric = "last month details"}
  }
})


export const { openSideBar, ytdAvg, forecast, lastMonthDetails } = uiSlice.actions

export default uiSlice.reducer;