import React from 'react'

function Entity({name , health}) {
  return (
    <div>
      <section className='container'>
      <h2>{name}</h2>
      <div className='healthbar'>
        <div className='healthbar__value' style={{width : health + "%"}}>{health}</div>
      </div>
      </section>
    </div>
  )
}

export default Entity