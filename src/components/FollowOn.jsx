import React from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const FollowOn = () => {
  return (
    <div className='my-3 font-bold text-gray-400'>
     <span>Follow On:</span>
     <div className='flex gap-5 pt-3'>
        <a className='hover:text-gray-100' target="_blank" rel="noopener noreferrer" href="https://github.com/VanshVSK"><FaGithub size={20}/></a>
        <a className='hover:text-gray-100' target="_blank" rel="noopener noreferrer" href="https://x.com/vansh_vsk"><FaXTwitter size={20}/></a>
        <a className='hover:text-gray-100' target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/vansh-kumar-330b5224a/"><FaLinkedinIn size={20}/></a>
      </div>
    </div>
  )
}

export default FollowOn
