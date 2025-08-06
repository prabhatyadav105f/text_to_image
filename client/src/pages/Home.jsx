import React from 'react'
import Header from '../componenets/Header'
import Steps from '../componenets/Steps'
import Description from '../componenets/Description'
import Test from '../componenets/Test'
import GenerateButton from '../componenets/GenerateButton'

const Home = () => {
  return (
    <div>
        <Header></Header>
        <Steps></Steps>
        <Description></Description>
        <Test></Test>
        <GenerateButton></GenerateButton>


    </div>
  )
}

export default Home