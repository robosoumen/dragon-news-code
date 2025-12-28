import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoryPromise = fetch('/public/categories.json').then((res) => res.json());

const Categories = () => {
    const categories = use(categoryPromise)
    return (
        <div>
            <h1 className='font-bold'>All Categories({categories.length})</h1>
            <div className='grid grid-cols-1 mt-4 gap-2'>
                {
                    categories.map((category) => (
                        <NavLink className={'btn bg-base-100 hover:bg-base-200 font-bold text-accent hover:text-xl hover:text-red-600'}  key={category.id} to={`/category/${category.id}`}>{category.name}</NavLink>
                    ))
                }
            </div>
        </div>
    );
};

export default Categories;