import React, { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addMobileStart } from '../../../redux/actions/mobile.action'

export default function AddPublic() {
    const loginUser = useSelector(state => state.user.loginUser)
    const [mobile, setMobile] = useState({ mobile: '' });
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const inputChange = (e) => {
        setMobile({ ...mobile, [e.target.name]: e.target.value });
    }
    const submit = (e) => {
        e.preventDefault();
        console.log(mobile);
        dispatch(addMobileStart(mobile))
        setTimeout(() => {
            navigate(`/${loginUser.status}/publicmobile`)
        }, 1000);
    }

    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item role-container'>
                    <div className='role'>
                        <h2>Add Public Mobile No</h2>
                        <Link to={`/${loginUser.status}/publicmobile`}><button>Back </button></Link>
                    </div>
                    <form className='role-input' onSubmit={submit}>
                        <label htmlFor="">Add Public Mobile No</label><br />
                        <input type="text" placeholder='Enter Mobile no' name='mobile'
                            onChange={(e) => inputChange(e)} />
                        <br />
                        <button type='submit'>Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}
