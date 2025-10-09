import React, { useEffect, useState } from 'react';
import useApps from '../HOOKS/useApps';
import { getStoredApp } from '../Utility/AddToLS';
import downloadimg from '../assets/icon-downloads.png'
import ratingimg from '../assets/icon-ratings.png'
import InstalationPageError from './InstalationPageError';
import { toast, ToastContainer } from 'react-toastify';

const Installation = () => {
    const appsdata = useApps()
    const { apps } = appsdata
    const [instalation, setinstalation] = useState([])
    const [sort, setsort] = useState('')
   const currentApps = localStorage.getItem('InstalledApps');

    useEffect(() => {
        const storedAppData = getStoredApp()

        const convertedstoredapp = storedAppData.map(id => parseInt(id))
        const MyInstalations = apps.filter(ap => convertedstoredapp.includes(ap.id))
        setinstalation(MyInstalations)
     
    }, [apps])

    const handleSort = (type) => {
        setsort(type)
        if (type === 'downloads') {
            const sortedByDownloads = [...instalation].sort((a, b) => a.downloads - b.downloads)
            setinstalation(sortedByDownloads)
        }
        if (type === 'ratingAvg') {
            const sortedByRAtingavg = [...instalation].sort((a, b) => a.ratingAvg - b.ratingAvg)
            setinstalation(sortedByRAtingavg)
        }


    }

    const handleUnisntall = (id) => {
        toast.success('App Uninstalled succesfully')


        const currentinstalledappsSTR = localStorage.getItem('InstalledApps')
        let currentInstalledApps = currentinstalledappsSTR ? JSON.parse(currentinstalledappsSTR) :{}
        console.log(currentInstalledApps)
        const  currentinstallstr = localStorage.getItem('installButtons')
        let currentInstallbtn = currentinstallstr? JSON.parse(currentinstallstr):{};
        console.log(currentInstallbtn)
        
        const {[id]: removeApp, ...newinstallApps} = currentInstalledApps
        const {[id] : removeBtn,...newInstallbtn} = currentInstallbtn 
     localStorage.setItem('installedApps', JSON.stringify(newinstallApps))
     localStorage.setItem('installButtons', JSON.stringify(newInstallbtn))
     setinstalation(prevInstalation =>
        prevInstalation.filter(app => app.id !== id)
     )
}




    return (
        <div>
            <h2 className='text-center text-3xl  font-bold mt-10'>Your Installed Apps</h2>
            <p className='text-center text-gray-400'>Explore All Trending Apps on the Market developed by us</p>
            <div className='container mx-auto '>
                <div className='flex sn:flex-col justify-between items-center'>
                    <div className=''>
                        <h2 className='text-xl font-semibold mt-8'>{instalation.length} Apps Found</h2>
                    </div>
                    <div>
                        <details className="dropdown">
                            <summary className="btn m-1">sort by:{sort ? sort : ''}</summary>
                            <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                <li><a onClick={() => handleSort('downloads')}>Downloads</a></li>
                                <li><a onClick={() => handleSort('ratingAvg')}>Ratings</a></li>
                            </ul>
                        </details>
                    </div>
                </div>
                {instalation && instalation.length > 0 ? (
                    instalation.map(app => (
                        <div className='flex justify-between mt-4 shadow-md p-5'>
                            <div className='flex  gap-2 items-center '>
                                <div>
                                    <img className='h-[50px] w-[50px]' src={app.image} alt="" />
                                </div>
                                <div>
                                    <h1>{app.title}</h1>
                                    <div className='grid grid-cols-3 w-[180px] '>
                                        <div className='flex items-center '>

                                            <img className='h-[10px] w-[10px] ' src={downloadimg} alt="" />
                                            <p className='text-green-400 '>{app.downloads}</p>
                                        </div>
                                        <div className='flex items-center mr-2 ml-10'>
                                            <img className='h-[10px] w-[10px]' src={ratingimg} alt="" />
                                            <p className='text-[#FF8811]'>{app.ratingAvg}</p>
                                        </div>
                                        <div className='flex items-center ml-5'>
                                            <p className='text-gray-400'>{app.size}MB</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button
                                className='text-white bg-[#00D390] p-2 px-3 rounded-md'
                                onClick={() => handleUnisntall(app.id)}>Uninstall</button>
                        </div>
                    ))) : (
                    <InstalationPageError></InstalationPageError>

                )


                }



                <ToastContainer></ToastContainer>

            </div>
        </div>
    );
};

export default Installation;