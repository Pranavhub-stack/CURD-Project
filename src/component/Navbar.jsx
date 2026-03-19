import React from 'react'

const Navbar = ({settoggle,toggle}) => {
    return (
        <div className='h-[10vh] px-10 flex items-center justify-between bg-gradient-to-r from-gray-900 to-black shadow-md'>

            <div className='h-[60px] flex items-center gap-2'>
                <img
                    className="h-full w-full object-cover rounded-full border-2 border-white"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcxYm4FfGa3yNBgy8Qf76dfzNAjNe6TD8BdQ&s"
                    alt="logo"
                />
                <h1 className='text-white text-xl font-semibold'>MyApp</h1>
            </div>

        
            <div className='text-gray-300 flex gap-8 text-lg font-medium'>
                <p className='cursor-pointer hover:text-white transition duration-300'>Home</p>
                <p className='cursor-pointer hover:text-white transition duration-300'>About</p>
                <p className='cursor-pointer hover:text-white transition duration-300'>Contact</p>
            </div>
            <div>
                <button onClick={()=> settoggle((prev)=> !prev)} className='bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition duration-300 shadow-md'>
                {toggle? "Show Users": "Add Users" }
                </button>
            </div>

        </div>
    )
}

export default Navbar;