import React from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../../../components/Sidebar'
import { useDispatch, useSelector } from 'react-redux'
import { deleteMobileStart } from '../../../redux/actions/mobile.action'

export default function OurPublic() {
    const loginUser = useSelector(state => state.user.loginUser)
    const allMobile = useSelector(state => state.mobile.allMobiles)
    const dispatch = useDispatch()
    const deleteMobile = (id) => {
        console.log(id);
        dispatch(deleteMobileStart(id))
    }

    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item role-container'>
                    <div className='role'>
                        <h2>Public Mobile No</h2>
                        <Link to={`/${loginUser.status}/addpublic`}><button>Add </button></Link>
                    </div>
                    <ul className='role-item'>
                        {
                            allMobile?.length > 0 ? allMobile.map((mobile) => (

                                <div key={mobile._id}>
                                    <li>{mobile.mobile}</li>
                                    <button onClick={() => deleteMobile(mobile._id)}>Delete</button>
                                </div>

                            )) : <div>
                                <li>No Mobile</li>

                            </div>
                        }

                    </ul>

                </div>
            </div>
        </>
    )
}
