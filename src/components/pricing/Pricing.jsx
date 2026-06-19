import React from 'react'
import Back from '../common/Back'
import img from '../images/pricing.jpg'
import PriceCard from '../home/price/PriceCard'

const Pricing = () => {
  return (
    <>
        <section className="services mb">
            <Back name='Services' title='Services - All Services' cover={img}/>
            <div className="price container">
                <PriceCard/>
            </div>
        </section> 
    </>
  )
}

export default Pricing
