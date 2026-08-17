import { useForm } from "react-hook-form";
import Button from "../button/Button";
import Card from "../card/Card";
import { useState } from "react";

function Form() {
  const [showForm, setFrom] = useState([]);

  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    console.log("form submitted ", data);
    setFrom((prevData) => [...prevData, data]);
  };
  return (
    <>
      <div className="bg-blue-100 flex flex-col ">
        <p className="font-bold text-5xl m-auto text-blue-600">
          Students Registration Form
        </p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className=" flex flex-col gap-10 w-full max-w-3xl h-full m-auto p-8  shadow-lg/30 bg-amber-50  rounded-xl my-10">
            <div className="flex flex-col gap-1">
              <label htmlFor="fullname" className=" font-medium text-xl">
                Full Name
              </label>
              <input
                className=" shadow-xl/10 rounded-xl  p-3"
                type="text"
                placeholder="Enter your full name"
                {...register("fullname", {
                  required: true,
                  maxLength: {
                    value: 20,
                    message: "Length should not exceed 20 character",
                  },
                })}
              />
              {errors.fullname && (
                <p className="text-red-600">{errors.fullname.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className=" font-medium text-xl">
                Email
              </label>
              <input
                className=" shadow-md rounded-sm border p-2"
                type="email"
                placeholder="Enter your email"
                {...register("email", {
                  required: true,
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Enter the valid email",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-600">{errors.email.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="pwd" className=" font-medium text-xl">
                Admission Password
              </label>
              <input
                id="pwd"
                className=" shadow-md rounded-sm border p-2"
                type="password"
                placeholder="Create Password"
                {...register("pwd", {
                  required: "Password is required",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message:
                      "password must contain atleast 1 character, 1 special symbol and minimum 6 number",
                  },
                })}
              />
              {errors.pwd && (
                <p className="text-red-600">{errors.pwd.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="age" className=" font-medium text-xl">
                Age
              </label>
              <input
                id="age"
                className=" shadow-md rounded-sm border p-2"
                type="text"
                placeholder="Enter your age"
                {...register("age", {
                  required: "Age is Required",
                  valueAsNumber: true,
                  min: { value: 1, message: '"Age must be at least 1 ' },
                  max: { value: 120, message: "Age cannot excede 120" },
                })}
              />
              {errors.age && (
                <p className="text-red-600">{errors.age.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="dob" className=" font-medium text-xl">
                Date of Birth
              </label>
              <input
                id="dob"
                className="shadow-md rounded-sm border p-2"
                type="date"
                {...register("dob", {
                  required: "Date of birth is required",
                })}
              />

              {errors.dob && (
                <p className="text-red-600">{errors.dob.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="time" className=" font-medium text-xl">
                Preferred Interview Time
              </label>
              <input
                id="time"
                className="shadow-md rounded-sm border p-2"
                type="time"
                {...register("time", {
                  required: "Please select interview time",
                })}
              />

              {errors.time && (
                <p className="text-red-600">{errors.time.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-5 font-medium">
              <p className="font-medium block">Gender</p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="male"
                    name="gender"
                    value="male"
                    {...register("gender", { required: "Gender is required" })}
                  />
                  <label htmlFor="male">Male</label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="female"
                    name="gender"
                    value="female"
                    {...register("gender", { required: "Gender is required" })}
                  />
                  <label htmlFor="female">Female</label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="other"
                    name="gender"
                    value="other"
                    {...register("gender", { required: "Gender is required" })}
                  />
                  <label htmlFor="other">Other</label>
                </div>
                {errors.gender && (
                  <p className="text-red-600">{errors.gender.message}</p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-medium" htmlFor="course">
                Select Course
              </label>
              <select
                className="font-medium shadow-md border p-2 rounded-sm"
                id="course"
                {...register("course", {
                  required: "Please select one course among these.",
                })}
              >
                <option></option>
                <option value="btech">B.Tech</option>
                <option value="mtech">M.Tech</option>
                <option value="bca">BCA</option>
                <option value="mca">MCA</option>
                <option value="bba">BBA</option>
                <option value="mba">MBA</option>
              </select>
              {errors.course && (
                <p className="text-red-600">{errors.course.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-medium" htmlFor="address">
                Address
              </label>
              <textarea
                className="shadow-md p-2 rounded-sm border"
                placeholder="Type your correct address"
                id="address"
                {...register("address", {
                  required: "Address is required",
                })}
              />
              {errors.address && (
                <p className="text-red-600">{errors.address.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Skills</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="html">Html</label>
                  <input
                    type="checkbox"
                    id="html"
                    value="html"
                    name="skills"
                    {...register("skills", {
                      validate: (value) =>
                        value.length > 0 || "Please select atleast one skill",
                    })}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="css">CSS</label>
                  <input
                    type="checkbox"
                    id="css"
                    value="css"
                    name="skills"
                    {...register("skills")}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="js">JS</label>
                  <input
                    type="checkbox"
                    id="js"
                    value="js"
                    name="skills"
                    {...register("skills")}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="react">React Js</label>
                  <input
                    type="checkbox"
                    id="react"
                    value="react"
                    name="skills"
                    {...register("skills")}
                  />
                </div>
                {errors.skills && (
                  <p className="text-red-600">{errors.skills.message}</p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-medium" htmlFor="photo">
                Upload Photo
              </label>
              <input
                className="shadow-md p-2 border rounded-sm"
                type="file"
                id="photo"
                {...register("photo", { required: "Please upload the image" })}
              />
              {errors.photo && (
                <p className="text-red-600">{errors.photo.message}</p>
              )}
            </div>
            <div className="flex flex-row gap-4">
              <input
                className="text-xl font-medium border-2 rounded-sm"
                type="checkbox"
                id="terms"
                {...register("condition", {
                  required: "please click the check box",
                })}
              />
              <label className="font-medium" htmlFor="terms">
                Agree to terms and conditions
              </label>
            </div>
            {errors.condition && (
              <p className="text-red-600">{errors.condition.message}</p>
            )}
            <Button />
          </div>
        </form>
        {showForm.map((data, idx) => (
          <Card key={idx} data={data} />
        ))}
      </div>
    </>
  );
}
export default Form;
