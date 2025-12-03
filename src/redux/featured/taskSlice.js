import { createSlice } from "@reduxjs/toolkit";
const initialState ={
    tasks:[]
}
const taskSlice=createSlice({
    name:'taskSlice',
    initialState,
    reducers:{
        addTask:(state ,{payload})=>{
            if(state.tasks.length === 0){
             state.tasks.push({ id: '1',
                status: 'pending', ...payload });

            }else{
                state.tasks.push({id : state.tasks.length + 1 ,
                    status: 'pending', ...payload})
            }
           
        },
        removeTask:(state,{payload})=>{
            state.tasks.filter((i)=>i.id !== payload)
            console.log(state.tasks);

        },
        updateStatus:(state,{payload})=>{
        const updateStatus=state.tasks.find((item)=> item.id === payload.id)
        updateStatus.status=payload.status
        }
    }
})
export const {addTask,removeTask,updateStatus}=taskSlice.actions
export default taskSlice.reducer