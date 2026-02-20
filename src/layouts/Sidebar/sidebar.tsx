import React from 'react'
import { useNavigate } from 'react-router-dom';
import "./sidebar.css"

const Sidebar = () => {

    const navigate = useNavigate();

    const handleView = () => {
        navigate('/demographics/view');
    }

    const handleEdit = () => {
        navigate('/demographics/edit');
    }

    return (
        <div className='sidebar-container'>
            <div className='button'>
               <button onClick={handleView} style={{border:"1px solid red",borderRadius:"10px",marginTop: "11px"}}>demographic view</button>
            <button onClick={handleEdit} style={{border:"1px solid red",borderRadius:"10px"}}>demographic edit</button>
            </div>
  
        </div>
    )


}

export default Sidebar;