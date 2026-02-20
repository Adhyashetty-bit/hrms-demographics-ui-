import React from 'react'
import "./topbar.css"

const TopBar = () => {
  return (
    <div  className='topbar'>
        <div style={{display:"flex",flexDirection:"row",justifyContent:"center",alignItems:"center",gap:"10px"}}>
            <img src='https://tse2.mm.bing.net/th/id/OIP.GzepuUJZaHuYLVEIarqR_wHaHa?pid=Api&P=0&h=180'  width={40} height={50}/>
        <h1>DemoGraphics</h1>   
        </div>
        <div>
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="logo" width={20} height={20}/>
            <p>User Admin</p>
        </div>
    </div>
  )
}

export default TopBar