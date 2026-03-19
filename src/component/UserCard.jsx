import React from "react";

const UserCard = ({ user, handleDelete }) => {
    return (
        <div className="w-[300px] bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden">
            <div className="h-20 bg-gradient-to-r from-indigo-500 to-purple-500"></div>

            <div className="flex flex-col items-center -mt-10 px-5 py-4">
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/User_icon-cp.svg/500px-User_icon-cp.svg.png"
                    alt={user.name || "User"}
                    className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
                />

                <div className="flex flex-col items-center mt-3">
                    <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
                    <span className="text-sm text-gray-700 mt-1 px-3 py-1 bg-indigo-100 rounded-full">
                        {user.role}
                    </span>
                </div>

                <div className="mt-3 text-center space-y-1">
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <p className="text-sm text-gray-600">{user.mobile}</p>
                </div>

                <div className="flex gap-3 mt-4 w-full">
                    <button className="flex-1 py-2 rounded-lg border border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white transition cursor-pointer">
                        Update
                    </button>
                    <button  
                        onClick={() => handleDelete(user.emp_id)} 
                        className="flex-1 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition cursor-pointer"
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserCard; 