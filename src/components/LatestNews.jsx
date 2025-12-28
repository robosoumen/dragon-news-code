import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-9 bg-base-200 p-4'>
            <p className='text-base-100 bg-secondary px-3 py-3'>Latest</p>
            <Marquee className='flex gap-9 text-red-600 ' pauseOnHover={true} speed={20}>
                
                 <p className='font-semibold'>1-Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                 <p className='font-semibold'>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                
            </Marquee>
           
        </div>
    );
};

export default LatestNews;