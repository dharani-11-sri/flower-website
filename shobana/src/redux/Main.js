import { configureStore } from '@reduxjs/toolkit'
import CounterReducer from "./CounterSlice"
import CardSlice from "./CardSlice"

export const Main = configureStore({
  reducer: {
    toys:CounterReducer,
    Cart:CardSlice,
    
  },
})
