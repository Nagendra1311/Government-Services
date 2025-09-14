import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Outlet, useNavigate } from 'react-router-dom'

export default function Auth() {
    const loginUser = useSelector(state => state.user.loginUser)
    const navigate = useNavigate();

    useEffect(() => {
        if (!loginUser) {
            navigate('/login')

        }
    })

    return (
        <div>
            <Outlet />
        </div>
    )
}
