import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Frontend/Home'
import Contact from '../pages/Frontend/Contact'
import LoginSingUp from '../pages/Frontend/LoginSingUp'
import Dashboard from '../pages/backend/dashboard/Dashboard'
import About from '../pages/Frontend/About'
import Auth from '../pages/backend/Auth'
import Editprofile from '../pages/backend/dashboard/Editprofile'

import Role from '../pages/backend/Role.jsx/Role'
import AddRole from '../pages/backend/Role.jsx/AddRole'
import AllUser from '../pages/backend/users/AllUsers'
import AddUser from '../pages/backend/users/AddUser'
import EditUser from '../pages/backend/users/EditUser'
import { useSelector } from 'react-redux'
import Profile from '../pages/backend/dashboard/Profile'
import Service from '../pages/backend/servicess/Service'
import AddService from '../pages/backend/servicess/AddService'
import Services from '../pages/Frontend/Services'
import EditService from '../pages/backend/servicess/EditService'
import OurPublic from '../pages/backend/OurPublic/OurPublic'
import AddPublic from '../pages/backend/OurPublic/AddPublic'
import PageNotFound from '../pages/Frontend/PageNotFound'




export default function Router() {
    const loginUser = useSelector(state => state.user.loginUser)

    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/publicservices' element={<Services />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/login' element={<LoginSingUp />} />
            {/* <Route path='*' element={<PageNotFound />} /> */}
            <Route path="*" element={<Home />} />

            <Route path={`/${loginUser.status}`} element={<Auth />} >
                <Route path='dashboard' element={<Dashboard />} />
                <Route path='profile' element={<Profile />} />
                <Route path='editprofile/:id' element={<Editprofile />} />
                <Route path='alluser' element={<AllUser />} />
                <Route path='adduser' element={<AddUser />} />
                <Route path='edituser/:id' element={<EditUser />} />
                <Route path='roles' element={<Role />} />
                <Route path='addrole' element={<AddRole />} />
                <Route path='service' element={<Service />} />
                <Route path='addservice' element={<AddService />} />
                <Route path='editservice/:id' element={<EditService />} />
                <Route path='publicmobile' element={<OurPublic />} />
                <Route path='addpublic' element={<AddPublic />} />
            </Route>

        </Routes>
    )
}
