import React from 'react';
import { Link } from 'react-router';
import NotFoundimg from '../assets/App-Error.png'
const AppNotFound = () => {
    return (
        <div className='container mx-auto'>
            <div className='w-[750px] mx-auto '>
                <img className='[420px] mx-auto' src={NotFoundimg} alt="" />
                <h2 className='text-center text-2xl font-bold'>OPPS!! APP NOT FOUND</h2>
                <p className='text-center text-gray-400'>The App you are requesting is not found on our system.  please try another apps</p>
                <div className='flex justify-center text-center'>
                    <Link to='/' className='  w-40 rounded-sm py-2 bg-gradient-to-r text-white mr-8 from-[#632EE3]  to-[#9F62F2]'>Go Back!</Link>
                </div>
            </div>
        </div>
    );
};

export default AppNotFound;