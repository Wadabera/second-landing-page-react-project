import React from 'react'

function MenuItem({ image, name, price }) {
  //image, name, price are destructuring props
  /*in other wise
   function MenuItem(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <p>{props.price}</p>
      <div style={{ backgroundImage: `url(${props.image})` }}></div>
    </div>
  )
}
  */

  return (
    <div className='menuItem'>
      <div style={{ backgroundImage: `url(${image})` }}></div>
      <h1>{name}</h1>
      <p>{price}</p>
     
      </div>

    
  )
}

export default MenuItem;
