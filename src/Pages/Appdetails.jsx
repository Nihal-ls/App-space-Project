import React, { useEffect, useState } from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import downloadimg from '../assets/icon-downloads.png'
import ratingimg from '../assets/icon-ratings.png'
import reviewImg from '../assets/icon-review.png'
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AddToStoredLS } from '../Utility/AddToLS';
import { ToastContainer } from 'react-toastify';


const Appdetails = () => {
    
    const { id } = useParams()
    const apps = useLoaderData()
    const app = apps.find(a => String(a.id) === id)
    const { image, title, description, reviews, size, ratings, ratingAvg, companyName, downloads } = app
  
  
     const [btnText,setbtnText] = useState(() => {
    const saved = localStorage.getItem("installButtons");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("installButtons", JSON.stringify(btnText))
  },[btnText])

    const handleInstallNowBtn = id => {
        setbtnText({...btnText, [id]: true})
        AddToStoredLS(id)
    }



    return (
        <div>
            <div className='mx-auto container mt-10 shadow-md p-5'>
                <div className='flex gap-5 items-center mx-auto  border-b-2 border-dashed border-gray-200 pb-10'>
                    <div>
                        <img className='h-[250px] w-[250px]' src={image} alt="" />
                    </div>
                    <div className=''>
                        <h1 className='text-2xl font-bold'>{title}</h1>
                        <p className='text-[#627382] mt-2 border-b-1 border-dashed border-gray-200 pb-5'>Developed by <span className='font-bold bg-gradient-to-r from-[#632EE3]  to-[#9F62F2] bg-clip-text text-transparent'>{companyName}</span></p>
                        <div className='grid grid-cols-3 mt-5 gap-10'>
                            <div className=''>
                                <img className='h-[30px] w-[30px]' src={downloadimg} alt="" />
                                <p className='text-gray-400 font-semibold text-lg'>Downloads</p>
                                <h2 className='text-2xl font-bold '>{downloads}</h2>
                            </div>
                            <div>
                                <img className='h-[30px] w-[30px]' src={ratingimg} alt="" />
                                <p className='text-gray-400 font-semibold text-lg'>Average Ratings</p>
                                <h2 className='text-2xl font-bold '>{ratingAvg}</h2>
                            </div>
                            <div>
                                <img className='h-[30px] w-[30px]' src={reviewImg} alt="" />
                                <p className='text-gray-400 font-semibold text-lg'>Total Reviews</p>
                                <h2 className='text-2xl font-bold '>{reviews}</h2>
                            </div>
                        </div>
                        <button id='InstallBtn'
                         onClick={() => handleInstallNowBtn(id)}
                          className='bg-[#00D390] p-3 rounded-md
                           text-white text-xl mt-5' >{btnText[id] ? 'installed': `Install (${size}) Mb`}</button>
                        <ToastContainer
                            position="top-right"
                            autoClose={3000}
                            hideProgressBar={false}
                            newestOnTop={false}
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss
                            draggable
                            pauseOnHover
                        />
                    </div>
                </div>
                <div>
                    <h2 className='mt-8 text-xl font-bold'> Ratings</h2>
                </div>
                <div className='bg-base-100 border rounded-xl p-4 h-80'>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={ratings}
                            layout="vertical"
                            margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="name" type="category" />
                            <Tooltip />
                            <Bar dataKey="count" fill="#ff9800" barSize={20} radius={[5, 5, 5, 5]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div>
                    <h2 className='mt-8 text-xl font-bold'> Description</h2>
                    <p className='text-gray-400'>{description}</p>

                </div>
            </div>
        </div>

    );
};


export default Appdetails;