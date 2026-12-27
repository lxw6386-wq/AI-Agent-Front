<script setup lang="ts">

</script>

<template>
    <div class="min-h-screen">
      <header class="flex items-center h-[74px] bg-gray-100 border-b border-gray-200 px-4">顶部导航</header>

      <div class="flex flex-row h-[calc(100vh-74px)]">
      <div class="w-2/3 bg-gray-50 h-full">
        <header class="flex items-center h-16 border-b border-gray:200 px-7 text-xl text-gral-700">
        左侧的应用编排</header>
      <div class="flex flex-row h-full">
        <div class="flex-1 border-r border-gray:200">人设与回复</div>
        <div class="flex-1 p-6">应用能力</div>
      </div>
      </div>
      <div class="flex  flex-col w-1/3 bg-white h-full">
        <header class="flex items-center h-16 px-4 text-xl bg-white border-b border-gray:200 shadow-sm">
        右侧的预览(调试与预览)</header>
      <div class="h-full min-h-0 px-6 py-7 overflow-hidden overflow-y-scroll"></div>
<!--        人类消息-->
        <div class="flex flex-row gap-2 mb-6">
<!--          头像-->
        <a-avatar class="flex-shrink-0" :size="30">ai</a-avatar>
<!--          实际消息-->
          <div class="flex flex-col gap-2">
            <div class="font-semibold text-gray-700">human</div>
            <div class="bg-blue-700 text-white border border-blue-800 px-4 py-3 round-2xl leading-5">
              请详细解释一下LLM
            </div>
          </div>
        </div>
<!--        ai 消息-->
        <div class="flex flex-row gap-2 mb-6">
          <!--          头像-->
          <a-avatar class="flex-shrink-0" :size="30">ai
            <icon-apps></icon-apps>
          </a-avatar>
          <!--          实际消息-->
          <div class="flex flex-col gap-2">
            <div class="font-semibold text-gray-700">aiagent 机器人</div>
            <div class="bg-gray-100 text-gray-800 border border-gray-200 px-4 py-3 round-2xl leading-5">
              请详细解释一下LLM
            </div>
          </div>
        </div>

        <div class="flex flex-row gap-2 mb-6">
          <!--          头像-->
          <a-avatar class="flex-shrink-0" :size="30">ai
          <icon-apps></icon-apps>
          </a-avatar>
          <!--          实际消息-->
          <div class="flex flex-col gap-2">
            <div class="font-semibold text-gray-700">aiagent 机器人</div>
            <div class="bg-gray-100 text-gray-800 border border-gray-200 px-4 py-3 round-2xl leading-5">
              <icon-loading></icon-loading>
            </div>
          </div>
        </div>

      </div>
      </div>
    </div>
</template>

<style scoped>

</style>
