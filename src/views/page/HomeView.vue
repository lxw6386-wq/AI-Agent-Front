<script setup lang="ts">
import {useCounterStore} from '@/stores/counter.ts'
import {userAccountStore} from '@/stores/account.ts'


const counterStore=userAccountStore()
function updateName(){
  counterStore.update({name:"aiAgent"})
}

</script>

<template>
  <p>这是主页</p>
  <p>当前登录账号为:{{counterStore.account.name}}</p>
  <p>当前登录邮箱为:{{counterStore.account.email}}</p>
  <a-button type="primary" @click="updateName()">更新名字</a-button>
  <a-button @click="counterStore.clear">重置</a-button>
  <router-link to="space/apps">跳转到应用列表</router-link>
</template>

<style scoped>

</style>
