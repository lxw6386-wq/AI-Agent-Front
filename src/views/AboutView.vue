<template>
  <div class="about">
    <h1>This is an about page</h1>
    <a-button type="primary">注册登录</a-button>

    <h1 class="text-3xl front-bold underline text-blue-500">hello world!</h1>
    <a-avatar :style="{backgroundColor:'#3370ff'}"><icon-user /></a-avatar>

  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
