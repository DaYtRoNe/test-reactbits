import React from 'react'
import DotGrid from './components/DotGrid'

const App = () => {
  return (
    <div className='w-screen h-screen relative justify-center items-center'>
      <div style={{ width: '100%', height: '600px', position: 'relative' }}>
        <DotGrid
          dotSize={5}
          gap={15}
          baseColor="#271e37"
          activeColor="#5227FF"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
      </div>
      <h1>Hello World</h1>
    </div>
  )
}

export default App