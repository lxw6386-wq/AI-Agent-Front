<script setup lang="ts">
import { post } from '@/utils/request.ts'

async function debug(){
  const response=await post('/app/053be57c-86fa-43c2-a7d8-0546e56498a9',{
    body:{query:'你好，你是谁'}
  })
  console.log("response",response)
}
</script>

<template>
  <a-button @click="debug">发起请求</a-button>
</template>

<style scoped>

</style>
