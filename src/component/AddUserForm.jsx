


import { nanoid } from "nanoid";
import React from "react";
import { useForm } from "react-hook-form";

const AddUserForm = ({ setUsers, settoggle }) => {

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const handleFormSubmit = (data) => {
        const newUser = {
            ...data,
            emp_id: nanoid(), 
            role: data.role.charAt(0).toUpperCase() + data.role.slice(1) 
        };
        setUsers(prev => [...prev, newUser]);
        reset();
        settoggle(false); // 
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Add New User
                </h1>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit(handleFormSubmit)}>
                    <input
                        {...register('name', { required: "Employee name is required" })}
                        type="text"
                        placeholder="Employee Name"
                        className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    {errors.name && <p className="text-red-600">{errors.name.message}</p>}

                    <input
                        {...register('email', { 
                            required: "Employee email is required",
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: "Please enter a valid email"
                            }
                        })}
                        type="email"
                        placeholder="Employee Email"
                        className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    {errors.email && <p className="text-red-600">{errors.email.message}</p>}

                    <input
                        {...register('mobile', {
                            required: "Employee mobile is required",
                            minLength: { value: 10, message: "Min 10 digits required" },
                            maxLength: { value: 10, message: "Max 10 digits allowed" },
                        })}
                        type="text"
                        placeholder="Employee Mobile"
                        className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    {errors.mobile && <p className="text-red-600">{errors.mobile.message}</p>}

                    <div className="mt-2">
                        <p className="text-gray-700 font-medium mb-2">Select Role</p>
                        <div className="flex gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input {...register("role", { required: "Role is required" })} type="radio" name="role" value="manager" />
                                <span>Manager</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input {...register("role", { required: "Role is required" })} type="radio" name="role" value="employee" />
                                <span>Employee</span>
                            </label>
                        </div>
                        {errors.role && <p className="text-red-600">{errors.role.message}</p>}
                    </div>

                    <button
                        type="submit"
                        className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg transition duration-300"
                    >
                        Add User
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddUserForm;