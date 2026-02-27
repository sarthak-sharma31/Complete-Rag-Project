import React from 'react'
import { FaFileLines } from "react-icons/fa6";
import { BiCheckDouble } from "react-icons/bi";



export default function ChatMessages({data}) {
  console.log(data);
  return (
    <>
      <div className='uploadBox'>
        <FaFileLines size={50}/>
        <div className='docDetContainer'>
          <span className='docName'>{data.filename}</span>
          <span className='docDetails'>Total Characters: {data.char? "yes" : "99"}</span>
          <span className='docDetails'>Total Chunks: {data.total_chunks}</span>
        </div>

        <span className='successBox'><BiCheckDouble size={15}/>Success</span>
        </div>
    </>
  )
}