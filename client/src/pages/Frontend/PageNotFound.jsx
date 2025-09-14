import React from 'react'
import { Link } from 'react-router-dom'

export default function PageNotFound() {
    return (
        <div className='dashboard-container'>

            <h1>404 Page</h1>
            <p>This page is not Found</p>
            <Link to='/'><button >Home</button></Link>
        </div>

    )
}
