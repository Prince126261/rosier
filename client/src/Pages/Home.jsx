import React from 'react'
import Right from '../Components/Home/Right'

const Home = () => {
  return (
    <div className='bg-image upward-drop shadow-2xl relative h-screen'>
      <div>
        <img src="https://cohort-hackathon.onrender.com/combine-product.png" className='absolute -top-30 left-8' alt="" />
        <img src="https://cohort-hackathon.onrender.com/hero-base.png" alt="" />
      </div>
      <div className='absolute top-[40vh] right-[10vh]'>
        <Right/>
      </div>
    </div>
  )
}

export default Home