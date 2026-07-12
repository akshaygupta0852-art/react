import React from 'react'
import { Link, Outlet, useParams } from 'react-router-dom'

const Product = () => {

    // dynamic routing
    
    const params = useParams();
    console.log(params)
    return (
        <div>
            {/* Nested routes */}
            <div className='products'>
                <Link to='/product/men'>Men's collection</Link>
                <Link to='/product/women'>Women's collection</Link>
                <Link to='/product/kid'>Kid's collection</Link>
            </div>
            <h1>{params.id}</h1>
            <Outlet />
        </div>
    )
}

export default Product