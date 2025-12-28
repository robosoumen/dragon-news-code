import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { RxGithubLogo } from 'react-icons/rx';

const SocialLogin = () => {
    return (
        <div>
            <h2 className='font-bold mb-3'>Login With</h2>
            <div className='space-y-3'>
                <p className='btn btn-outline btn-secondary w-full'><FcGoogle size={20}/> Login With Google</p>
                <p className='btn btn-outline btn-primary w-full'><RxGithubLogo size={20} />Login With GitHub</p>
            </div>
        </div>
    );
};

export default SocialLogin;