import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex py-8 flex-col mx-auto items-center gap-3'>
            <img src={logo} alt="" />
            <p className='text-accent'>Journalism Without Fear or Favour</p>
            <p className='text-accent font-semibold'>{format(new Date(),'EEEE, MMMM dd, yyyy')}</p>
        </div>
    );
};

export default Header;