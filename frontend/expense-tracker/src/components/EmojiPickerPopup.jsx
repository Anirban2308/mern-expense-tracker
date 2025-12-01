import React, { useState } from 'react'
import EmojiPicker from 'emoji-picker-react'
import {LuImage,LuX} from 'react-icons/lu'

const EmojiPickerPopup = ({icon,onSelect}) => {
    const[isOpen,setIsOpen]=useState(false)
  return (
    <div className='flex flex-col md:flex-row items-start gap-5 mb-6'>
        <div className='flex items-center gap-4 cursor-pointer' 
        onClick={()=>setIsOpen(true)}>
            <div className='w-12 h-12  flex items-center justify-center text-2xl bg-purple-50 text-primary rounded-lg'>
                {icon ?(
                <img src={icon} alt='Icon' className='w-12 h-12'/>):
                (<LuImage/>
              )}
            </div>
            <p className=''>{icon ? "Change Icon" :"Pick Icon"}</p>
        </div>

     {isOpen && (
  <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black/30 z-50">
    <div className="relative bg-white rounded-lg shadow-lg p-4 z-50">
      
      {/* X button on top */}
      <button
        className="absolute top-2 right-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full w-8 h-8 flex items-center justify-center shadow z-50"
        onClick={() => setIsOpen(false)}
      >
        <LuX size={20} />
      </button>

      <EmojiPicker
        onEmojiClick={(emoji) => onSelect(emoji?.imageUrl || "")}
      />
    </div>
  </div>
)}


    </div>
  )
}

export default EmojiPickerPopup