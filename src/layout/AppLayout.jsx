import React, { useContext } from 'react'
import { Outlet } from 'react-router-dom'

import Header from '../components/Header'
import Footer from '../components/Footer'
import { GifContext } from '../context/GifContext'

const AppLayout = () => {
  const { giphyConfigured } = useContext(GifContext) ?? {}

  return (
    <div className='text-white min-h-screen'>
      <div className='lg:max-w-5xl px-5 py-4 mx-auto'>
        {giphyConfigured === false && (
          <div
            className='mb-4 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100'
            role='status'
          >
            <strong className='text-amber-50'>Giphy API key required.</strong> Open the project root{' '}
            <code className='rounded bg-black/30 px-1.5 py-0.5 text-xs'>.env</code>, set{' '}
            <code className='rounded bg-black/30 px-1.5 py-0.5 text-xs'>VITE_GIPHY_KEY</code> to your key from{' '}
            <a
              href='https://developers.giphy.com/dashboard'
              className='underline decoration-amber-500/60 underline-offset-2 hover:text-white'
              target='_blank'
              rel='noreferrer'
            >
              Giphy Developers
            </a>
            , then stop and run <code className='rounded bg-black/30 px-1.5 py-0.5 text-xs'>npm run dev</code> again.
          </div>
        )}
        {/* Sticky header + search bar */}
        <header className='sticky top-0 z-20 -mx-5 px-5 py-4 bg-[#0a0a0f]/95 backdrop-blur-sm'>
          <Header/>
        </header>

        <main>
          <Outlet/>
        </main>

        <Footer/>
      </div>
    </div>
  )
}

export default AppLayout
