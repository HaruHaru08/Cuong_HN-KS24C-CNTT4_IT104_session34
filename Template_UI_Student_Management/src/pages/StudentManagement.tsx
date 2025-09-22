import { useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import Toolbar from "../components/Toolbar";
import { useDispatch, useSelector } from "react-redux";
import type { ErrorForm, Student } from "../utils/types";

const StudentManagement = () => {
  const [toggle, setToggle] = useState<string>("OFF");
  const students = useSelector((data: any) => data.students);
  const dispath = useDispatch();
  const [keySearch, setKeySearch] = useState<string>("");
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [studentFormError, setStudentFormError] = useState<ErrorForm>({
    name: "",
    age: "",
    gender: "",
    birthday: "",
    address: "",
  });
  const checkForm = (student: Student) => {
    let flag = true;
    if (student.name === "") {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        name: "Tên sinh viên không được để trống",
      }));
    }
    if (!student.age) {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        age: "Tuổi không được để trống hoặc tuổi phải lớn hơn 0",
      }));
    }
    if (student.birthday === "") {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        birthday: "Ngày sinh không được để trống",
      }));
    }
    if (student.address === "") {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        address: "Địa chỉ không được để trống",
      }));
    }
    return flag;
  };
  const handleAddStudent = (student: Student) => {
    const isValid = checkForm(student);
    if (isValid) {
      dispath({ type: "ADD", payload: student });
      alert("Thêm mới thành công");
    }
  };
  const handleSearch = (keyword: string) => {
    setKeySearch(keyword.toLowerCase());
  };
  const handleUpdate = (student: Student) => {
    dispath({ type: "UPDATE", payload: student });
    alert("Cập Nhập thành công");
    setEditStudent(null);
  };
  const filterStudents = students.filter((item: Student) =>
    item.name.toLowerCase().includes(keySearch)
  );
  const isShow = (flag: string) => {
    setToggle(flag);
  };
  const onEdit = (student: Student) => {
    setEditStudent(student);
    setToggle("ON");
  };
  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar isShow={isShow} onSearch={handleSearch} />
        <StudentList students={filterStudents} onEdit={onEdit} />
      </div>
      <StudentForm
        isShow={isShow}
        toggle={toggle}
        onSubmit={handleAddStudent}
        onUpdate={handleUpdate}
        error={studentFormError}
        editStudent={editStudent}
      />
    </div>
  );
};

export default StudentManagement;
