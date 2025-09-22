export interface Student {
  id: string;
  name: string;
  age: number;
  gender: "Nam" | "Nữ";
  birthday?: string;
  address?: string;
}
export interface Action {
  type: string;
  payload: Student;
}
export interface ErrorForm {
  name: string;
  age: string;
  gender: string;
  birthday: string;
  address: string;
}
