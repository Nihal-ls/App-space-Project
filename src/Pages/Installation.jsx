import React, { useEffect, useState } from 'react';
import useApps from '../HOOKS/useApps';
import { getStoredApp } from '../Utility/AddToLS';
import Apps from './Apps';
import downloadimg from '../assets/icon-downloads.png'
import ratingimg from '../assets/icon-ratings.png'

const Installation = () => {
    const appsdata = useApps()
    const { apps } = appsdata
    const [instalation, setinstalation] = useState([])


    console.log(instalation)
    useEffect(() => {
        const storedAppData = getStoredApp()

        const convertedstoredapp = storedAppData.map(id => parseInt(id))
        const MyInstalations = apps.filter(ap => convertedstoredapp.includes(ap.id))
        setinstalation(MyInstalations)
    }, [apps])

    return (
        <div>
            <h2 className='text-center text-3xl  font-bold mt-10'>Your Installed Apps</h2>
            <p className='text-center text-gray-400'>Explore All Trending Apps on the Market developed by us</p>
            <div className='container mx-auto '>
                <div className='flex sn:flex-col justify-between'>
                    <div className=''>
                        <h2 className='text-xl font-semibold mt-8'>{instalation.length} Apps Found</h2>
                    </div>
                    <div>
                        <button>sort</button>
                    </div>
                </div>
                {
                    instalation.map(app =>
                        <div className='flex justify-between mt-4 shadow-md p-5'>
                            <div className='flex  gap-2 items-center '>
                                <div>
                                    <img className='h-[50px] w-[50px]' src={app.image} alt="" />
                                </div>
                                <div>
                                    <h1>{app.title}</h1>
                                   <div className='grid grid-cols-3 w-[180px]'>
                                     <div className='flex items-center '>

                                        <img className='h-[10px] w-[10px] ' src={downloadimg} alt="" />
                                        <p className='text-green-400'>{app.downloads}</p>
                                    </div>
                                    <div className='flex items-center mr-2'>
                                        <img className='h-[10px] w-[10px]' src={ratingimg} alt="" />
                                        <p className='text-[#FF8811]'>{app.ratingAvg}</p>
                                    </div>
                                  <div className='flex items-center mr-2'>
                                    <p className='text-gray-400'>{app.size}MB</p>
                                  </div>
                                   </div>
                                </div>
                            </div>
                            <button className='text-white bg-[#00D390] p-2 px-3 rounded-md'>Uninstall</button>
                        </div>
                    )
                }



            </div>
        </div>
    );
};

export default Installation;