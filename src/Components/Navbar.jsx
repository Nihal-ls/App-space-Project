import React from 'react';
import navLogo from '../assets/logo-D9NHcesw 1.png'
import githubimg from '../assets/fi_2111432.png'
import { NavLink } from 'react-router';
const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><NavLink to='/' className='hover:scale-120 transition ease-in-out'>Home</NavLink></li>
                            <li><NavLink to='/apps' className='hover:scale-120 transition ease-in-out'>Apps</NavLink></li>
                            <li><NavLink to='/Installation' className='hover:scale-120 transition ease-in-out'>Installation</NavLink></li>
                        </ul>
                    </div>
                    <img src={navLogo} className='ml-5' alt="" /><span className="font-bold  text-xl bg-gradient-to-r from-[#632EE3]  to-[#9F62F2] bg-clip-text text-transparent">AppSpace</span>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><NavLink to='/' className='hover:scale-120 transition ease-in-out'>Home</NavLink></li>
                        <li><NavLink to='/apps' className='hover:scale-120 transition ease-in-out'>Apps</NavLink></li>
                        <li><NavLink to='/Installation' className='hover:scale-120 transition ease-in-out'>Installation</NavLink></li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="hover:scale-120 transition ease-in-out btn bg-gradient-to-r text-white w-[145px] mr-8 from-[#632EE3]  to-[#9F62F2]" href='https://github.com/Nihal-ls/App-space-Project'><img src={githubimg} alt="" />Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;