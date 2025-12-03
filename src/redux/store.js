import { configureStore } from '@reduxjs/toolkit'
import tasksSlice from './featured/taskSlice'
import logger from 'redux-logger'


const store = configureStore({
  reducer:{
    tasksSlice:tasksSlice

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),
})
export default store