import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  totalcount: 20,
  toycount:120,
  rollercount:70,
  
}

export const counter= createSlice({
  name: 'toys',
  initialState,
  reducers: {  
    toysincrement: (state) => {
      state.totalcount += 1
      state.toycount+=1
    },
     rollerincrement: (state) => {
      state.totalcount += 1
      state.rollercount+=1
    },
    decrement: (state) => {
      state.rollercount -= 1
      state.toycount-=1
    },
    
    
  },
})

// Action creators are generated for each case reducer function
export const { toysincrement, rollerincrement,decrement, incrementByAmount } = counter.actions

export default counter.reducer