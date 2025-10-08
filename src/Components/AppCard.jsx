import React from 'react';
import { FaStarHalfAlt } from 'react-icons/fa';
import { FaDownload } from "react-icons/fa6";
import downloadimg from '../assets/icon-downloads.png'
import ratingsimg from '../assets/icon-ratings.png'
import { Link } from 'react-router';

const AppCard = ({ App }) => {

    const { title, ratingAvg, downloads, image } = App
    return (
        <div>

            <Link to={`/app/${App.id}`}>
                <div className='shadow-md hover:scale-105 transition ease-in-out rounded-md p-5 w-[348px] mx-auto'>
                    <img className='h-[150px] w-[150px] mx-auto mb-5' src={image} alt="" />
                    <h2 className='text-center text-xl font-semibold'>{title}</h2>
                    <div className='flex justify-between mt-3 p-5'>
                        <div className='flex bg-[#F1F5E8]  text-green-500 p-3 rounded-md items-center space-x-1'>
                            <div>
                                <img className='w-[20px] h-[20px]' src={downloadimg} alt="" />
                            </div>
                            <h2>{downloads}</h2>
                        </div>
                        <div className='flex items-center space-x-1 bg-[#FFF0E1]  p-3 rounded-md text-[#FF8811]'>
                            <div>
                                <img className='w-[20px] h-[20px]' src={ratingsimg} alt="" />
                            </div>
                            <h2>{ratingAvg}</h2>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default AppCard;