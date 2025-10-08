import React from 'react';
import { Link } from 'react-router';
import errrpageimg from '../assets/error-404.png'
const Errorpage = () => {
    return (
        <div className='flex justify-center items-center min-h-screen relative'>
            <div className='text-center' >
                <img src={errrpageimg} alt="" />
                <h1 className='text-2xl font-bold'>Oops, page not found!</h1>
                <p className='text-[#627382] mb-3 mt-3'>The page you are looking for is not available.</p>
                <Link className='btn bg-gradient-to-r px-8 py-5 text-white rounded-md from-[#632EE3] to-[#9F62F2]' to='/'>Go Back!</Link>
            </div>
        </div>
    );
};

export default Errorpage;