import React from 'react'
import LeftPanel from './components/home/LeftPanel'
import RightSidePanel from './components/home/RightSidePanel'

const Home = () => {
  return (
    <main className=' h-screen'>
	<div className='flex overflow-y-hidden h-[calc(100vh-10px)] max-w-[1700px] mx-auto border border-border rounded-lg shadow-lg'>
		{/* Green background decorator for Light Mode */}
		<div className='fixed top-0 left-0 w-full h-36  -z-30 gap-2'  />
		<LeftPanel />
		<RightSidePanel/>
	</div>
</main>
  )
}

export default Home