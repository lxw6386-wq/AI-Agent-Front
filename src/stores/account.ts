import { defineStore } from 'pinia'
import { ref } from 'vue'

const initConst={
  name:"aiagent",
  email:"storetest",
  avatar:""
}

export const userAccountStore=defineStore("account",()=>{

  const account=ref({...initConst})

  function update(params:any){
    Object.assign(account.value,params)
  }

  function clear(){
    account.value={...initConst}
  }

  return {account,update,clear}
})
