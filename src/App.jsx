import React, { useEffect, useState } from 'react'
import axios  from "axios";
import Card from './components/Card';


const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async ()=>{
    
    const response =  await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)

    setUserData(response.data);
    
}

  useEffect(function(){
      getData()
  },[index])



  let printUserData = <h3 className='text-gray-500 text-lg absolute top-1/2 left-1/2 -translate-x-1/2 font-semibold -translate-y-1/2'>Loading...</h3>

  if (userData.length>0) {
     printUserData = userData.map(function(elem, idx){

      return <div key={idx}>
        <Card elem={elem} />
      </div>
      
     })
  }


  return (
    <div className='bg-black h-screen overflow-auto p-4 text-white'>


      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>
      <div className=' flex items-center gap-6  justify-center '>
        <button 
        style={{opacity:index == 1 ? 0.6 : 1 }}
        onClick={()=>{
            if(index>1){
              setIndex(index-1)
              setUserData([])
              printUserData = 'Loading...'
            }
            
        }} className='bg-green-600 cursor-pointer active:scale-95 text-sm py-4 rounded-xl px-8'>Prev</button>
        <h4 className='bg-gray-800 p-2 rounded-xl px-4'>Page {index}</h4>
        <button onClick={()=>{
          setUserData([])
           setIndex(index+1)
           printUserData = 'Loading...'
        }} className='bg-red-600 text-sm cursor-pointer active:scale-95 rounded-xl py-4 px-8'>Next</button>
      </div>
    </div>
  )
}

export default App