import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";

import React, { useEffect } from "react";
import type { ErrorForm, Student } from "../utils/types";

interface StudentFormProps {
  onSubmit: (student: Student) => void;
  onUpdate: (student: Student) => void;
  toggle: string;
  isShow: (key: string) => void;
  editStudent: Student | null;
  error: ErrorForm;
}

type InputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({
  onSubmit,
  onUpdate,
  toggle,
  isShow,
  error,
  editStudent,
}) => {
  const [form, setForm] = React.useState<Student>({
    id: "",
    name: "",
    age: 0,
    gender: "Nam",
    birthday: "",
    address: "",
  });

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = () => {
    if (editStudent) {
      onUpdate(form);
    } else {
      onSubmit(form);
    }
    setForm({
      id: "",
      name: "",
      age: 0,
      gender: "Nam",
      birthday: "",
      address: "",
    });
  };
  const handleOff = () => {
    isShow("OFF");
    setForm({
      id: "",
      name: "",
      age: 0,
      gender: "Nam",
      birthday: "",
      address: "",
    });
  };
  useEffect(() => {
    if (editStudent) {
      setForm(editStudent);
    } else {
      setForm({
        id: "",
        name: "",
        age: 0,
        gender: "Nam",
        birthday: "",
        address: "",
      });
    }
  }, [editStudent]);
  return (
    <>
      {toggle === "ON" ? (
        <div className="w-1/3 p-4 border rounded-xl shadow">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold mb-4">Thông Tin Sinh Viên</h2>
            <button onClick={handleOff}>X</button>
          </div>
          <div className="flex flex-col gap-4">
            <TextField
              error={!!error.name}
              helperText={error.name}
              label="Tên sinh viên"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              helperText={error.age}
              error={!!error.age}
              label="Tuổi"
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              fullWidth
            />
            <Select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="Nam">Nam</MenuItem>
              <MenuItem value="Nữ">Nữ</MenuItem>
            </Select>
            <TextField
              helperText={error.birthday}
              error={!!error.birthday}
              type="date"
              label="Ngày sinh"
              name="birthday"
              value={form.birthday}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              helperText={error.address}
              error={!!error.address}
              label="Địa chỉ"
              name="address"
              value={form.address}
              onChange={handleChange}
              fullWidth
            />
            <Button variant="contained" color="primary" onClick={handleSubmit}>
              Submit
            </Button>
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default StudentForm;
