import React from 'react';

const AppcardLoader = ({count = 8}) => {
    return (
        <div className='mt-10 mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-screen-2xl mx-auto gap-2'>
              {Array.from({length: count}).map((_,i) =>  <div className="flex flex-col gap-4">
                <div key={i} className="skeleton h-32 w-full"></div>
                <div className="skeleton h-4 w-28"></div>
                <div className="skeleton h-4 w-full"></div>
                <div className="skeleton h-4 w-full"></div>
            </div>)}
        </div>
    );
};

export default AppcardLoader;