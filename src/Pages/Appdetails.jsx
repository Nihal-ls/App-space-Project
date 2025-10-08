import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const Appdetails = () => {
    const { id } = useParams()
    console.log(id)
    const apps = useLoaderData()
    console.log(apps)
    return (
        <div className='max-w-screen-2xl'>
           
        </div>
    );
};

export default Appdetails;