import React from 'react';
import swimming from '../../assets/swimming.png'
import clases from '../../assets/class.png'
import play from '../../assets/playground.png'

const Qzone = () => {
    return (
        <div className='bg-base-300 p-5 space-y-3'>
           <p className='font-bold'>Q-Zone</p>
           <div className='space-y-3'>
                <img src={swimming} alt="" />
                <img src={clases} alt="" />
                <img src={play} alt="" />
           </div>
        </div>
    );
};

export default Qzone;