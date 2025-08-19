import { createStore } from "redux";
import bookingReducer from "./booking/reducer"

const store = createStore(bookingReducer)

export default store