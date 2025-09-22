import type { Student } from "../../utils/types";
import type { Action } from "../../utils/types";
const initialState: Student[] = [
  {
    id: "SV001",
    name: "Thành Đạt",
    age: 18,
    gender: "Nam",
    birthday: "12/12/2006",
    address: "Hà Đông-Hà Nội",
  },
  {
    id: "SV002",
    name: "Văn Đoàn",
    age: 18,
    gender: "Nam",
    birthday: "24/06/2006",
    address: "Hưng Đạo-Hà Nội",
  },
  {
    id: "SV003",
    name: "Thu Trang",
    age: 18,
    gender: "Nữ",
    birthday: "03/09/2006",
    address: "Hát Môn-Hà Nội",
  },
];
export const reducerStudent = (state = initialState, action: Action) => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { ...action.payload, id: "SV00" + String(Number(state.length) + 1) },
      ];
    case "UPDATE":
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload } : item
      );
    case "DELETE":
      return state.filter((item) => item.id !== action.payload.id);
    default:
      return state;
  }
};
