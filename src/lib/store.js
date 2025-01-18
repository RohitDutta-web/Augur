import { configureStore } from "@reduxjs/toolkit";
import sideBarReducer from "./slices/uiTask.slice";

const store = configureStore({
  reducer: {
    sideBar : sideBarReducer
  },
})


export default store;