import { useState } from "react";
import { Input } from "../../Atoms";

const inputs = [
  {
    id: 1,
    label: "First Name :",
    placeholder: "Enter First Name",
    name: "firstName",
    type: "text",
    required: true,
    pattern: "^[A-Za-z ]{2,30}$",
    errorMessage: "First Name should be 2-30 letters",
  },
  {
    id: 2,
    label: "Last Name :",
    name: "lastName",
    placeholder: "Enter Last Name",
    type: "text",
    required: true,
    pattern: "^[A-Za-z ]{2,30}$",
    errorMessage: "Last Name should be 2-30 letters",
  },
  {
    id: 3,
    label: "Father's Name :",
    name: "fatherName",
    placeholder: "Enter Father's Name",
    type: "text",
    required: true,
    pattern: "^[A-Za-z ]{2,30}$",
    errorMessage: "Father's Name should be 2-30 letters",
  },
  {
    id: 4,
    label: "Address :",
    name: "address",
    placeholder: "Enter Your City / Address",
    className: "md:col-span-3",
    required: true,
    type: "text",
    errorMessage: "Please enter your address",
  },
  {
    id: 5,
    label: "Email :",
    name: "email",
    placeholder: "Enter Your Email",
    type: "email",
    required: true,
    errorMessage: "Please enter a valid email address",
  },
  {
    id: 6,
    label: "Phone Number :",
    name: "phoneNumber",
    placeholder: "e.g. +92 300 0000000",
    required: true,
    type: "tel",
    errorMessage: "Please enter a valid phone number",
  },
  {
    id: 7,
    label: "Highest Qualification :",
    name: "highestQualification",
    placeholder: "Enter Highest Qualification",
    type: "text",
    required: true,
    errorMessage: "Please enter your qualification",
  },
];

const Form = ({ id }) => {
  const [inputData, setInputData] = useState({
    firstName: "",
    lastName: "",
    fatherName: "",
    address: "",
    email: "",
    phoneNumber: "",
    highestQualification: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div key={id}>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 md:grid-cols-3">
        {inputs.map((item) => (
          <Input
            key={item.id}
            onChange={handleInput}
            value={inputData[item.name]}
            {...item}
          />
        ))}
      </div>
    </div>
  );
};

export default Form;
