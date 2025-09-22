import { combineReducers } from "redux";
import { reducerStudent } from "./studentReducer";

export const rootReducer = combineReducers({
  students: reducerStudent,
});
