import { allLinks } from '@/const/allLinks'
import { Phone } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='bg-[#171717] h-8 flex items-center justify-end px-8'>
      {allLinks.headerLinks.map((link, index) => (
        <Link key={index} to={link.path} className='text-[#bdbdbd] hover:text-white mx-4 transition-all'>{link.name}</Link>
      ))}
      <div className='bg-red-700 h-8 px-8 flex items-center text-white gap-2'><Phone size={15}/>+994 55 555 85 50</div>
     
    </div>
  )
}
export default Header