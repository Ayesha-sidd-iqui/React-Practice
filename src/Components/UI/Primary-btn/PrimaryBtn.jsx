import React from 'react'
import "./PrimaryBtn.css"
function PrimaryBtn({style,name, onClick}) {
  return (
    <div className='Primary-btn-container'>
         <button style={style} onClick={onClick} className="btn-primary">{name}</button>
    </div>
  )
}

export default PrimaryBtn
