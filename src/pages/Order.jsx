import React from 'react';
import { useState, useEffect } from 'react';
import * as Menu from "../services/MenuService";
const Order = () => {
    const [showMenu, setShowMenu] = useState([]);
    const fetchMenu = async() => {
        try {
            const data = await Menu.getAllMenus();
            setShowMenu(data);
        } catch (error) {
            console.log(error);
        }
    } 
    useEffect(()=>{
        fetchMenu();
    },[])
    return (
        <div className='relative h-full w-full'>
            <div className="absolute h-screen inset-0 z-0 bg-linear-to-t from-amber-900 via-amber-950 to-black"></div>
            <div className="relative z-10 h-screen flex flex-col">
                <nav className='m-3 py-5 px-8 rounded-xl border-2 bg-white/5 border-white/20 flex items-center justify-between'>
                  <p className='text-white text-lg'>Order date: 11/08/2025</p>
                  <button className='p-3 rounded-2xl bg-amber-700 cursor-pointer text-white hover:scale-95 transform transition duration-150 hover:bg-amber-800'>
                    My Cart
                </button>
                </nav>
                <input type="text" placeholder='Search your foods here' className='border-2 rounded-xl border-white/25 text-white p-3 m-3' />
                 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 mx-auto">
                    {showMenu.map((item) => (
                        <div className="p-2 flex flex-col" key={item.menuID}>
                            <button
                            className="container p-3 border-white/25 bg-white/5 border-2 cursor-pointer rounded-lg hover:scale-95 transition transform duration-300 hover:border-amber-500">
                                <img src={item.image} alt="" className='object-cover h-28 w-36 mb-2' />
                                <p className='text-white text-center mb-2'>{item.menuName}</p>
                                <hr className='text-white mb-2' />
                                <p className='text-amber-500'>pric: {item.price}  <br />
                                <span>unit: {item.unit.unitName}</span>
                                </p>
                            </button>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
}

export default Order;

