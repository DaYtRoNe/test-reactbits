import React from 'react'
import Particles from './components/Particles'
import DotGrid from './components/DotGrid'

const App = () => {
  return (
    <div className='w-screen h-screen flex items-center justify-center z-10' style={{ backgroundColor: '#000000', padding: -10 }}>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={600}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      {/* <div style={{ width: '100%', height: '100%', position: 'relative' }}>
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
      </div> */}
      <div className='absolute flex'>
        <h1 className='text-white text-4xl font-bold'>Particle Background</h1>
      </div>
    </div>
  )
}

export default App