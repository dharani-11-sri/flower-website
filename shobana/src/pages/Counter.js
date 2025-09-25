    
import React from 'react'
import { useSelector ,useDispatch} from 'react-redux'
import {toysincrement,rollerincrement,decrement,incrementByAmount} from '../redux/CounterSlice'

const Counter = () => {
     const data=useSelector((state)=>state.toys)
     const dispatch=useDispatch()
  
  return (
    <div>
       <h1> totalcount :{data.totalcount} </h1>
       <h1>Toys Count :{data.toycount}</h1>
       <h1>Roller count: {data.rollercount}</h1>
       <button onClick={()=>dispatch(toysincrement())}> Toys Increment</button>
       <button  onClick={()=>dispatch(rollerincrement())}>Roller Increment</button>
       <button  onClick={()=>dispatch(decrement())}>Decrement</button>
       <button  onClick={()=>dispatch(incrementByAmount(20))}> IncrementByAmount </button>
       
                </div>
  )
}

export default Counter
