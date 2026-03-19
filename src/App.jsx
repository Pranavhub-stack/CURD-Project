







import React, { useState } from 'react';
import Navbar from './component/Navbar';
import UserCard from './component/UserCard';
import AddUserForm from './component/AddUserForm';

const App = () => {
  const [toggle, settoggle] = useState(false);
  const [users, setUsers] = useState([
    {
      emp_id: 1,
      name: "John Doe",
      email: "john@example.com",
      mobile: "9876543210",
      role: "Manager"
    },
    {
      emp_id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      mobile: "9123456780",
      role: "Employee"
    }
  ]);

  
  let handleDelete = (emp_id) => {
    setUsers(users.filter(user => user.emp_id !== emp_id));
  }

  return (
    <div className='min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 p-6'>
      <Navbar settoggle={settoggle} toggle={toggle} />

      {toggle ? (
        <div>
          <AddUserForm setUsers={setUsers} settoggle={settoggle} />
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-10 my-10">
          {users.length > 0 ? (
            users.map((user) =>
              <UserCard 
                key={user.emp_id} 
                user={user} 
                handleDelete={handleDelete} 
              />
            )
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No users added yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;