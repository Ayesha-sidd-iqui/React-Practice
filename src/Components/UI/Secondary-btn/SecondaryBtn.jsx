import React from 'react'
import "./SecondaryBtn.css"


function SecondaryBtn({style,name}) {
  return (
    <div className='-Secondary-btn-container'>
         <button style={style} className="btn-secondary">{name}</button>
    </div>
  )
}

export default SecondaryBtn;
