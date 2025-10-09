import React, { useState } from 'react';
import AppCard from '../Components/AppCard';
import useApps from '../HOOKS/useApps';
import AppcardLoader from '../Components/AppcardLoader';
import AppNotFound from './AppNotFound';

const Apps = () => {
    const appsData = useApps()
    const { apps, loading, error } = appsData
    console.log(apps)
    const [search, setSearch] = useState('')
    console.log(search)
    const term = search.trim().toLocaleLowerCase()
    const searchedApps = term ? apps.filter(app => app.title.toLocaleLowerCase().
        includes(term)) : apps
    console.log(searchedApps)
    return (
        <div>
            <h1 className='text-center text-xl font-bold mt-10'>Our All Applications</h1>
            <p className='text-center text-sm text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='max-w-screen-2xl flex justify-between mx-auto mt-10'>
                <h1 className='font-semibold text-xl mb-5'>({searchedApps.length}) Apps Found</h1>
                <div>
                    {/* from daisy ui */}
                    <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input
                            value={search}
                            type="search"
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search" />
                    </label>
                </div>
            </div>
            {
                loading ? (<AppcardLoader count={16}></AppcardLoader>) : (
                      searchedApps.length > 0 ? (
                          <div className='mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  max-w-screen-2xl mx-auto gap-2'>
                        {
                            searchedApps.map((App) => <AppCard App={App} key={App.id}></AppCard>

                           ) 
                        }

                    </div>
                      

                ):(
                    <AppNotFound></AppNotFound>
                )
                )
            }
        </div>
    );
};

export default Apps;