<script setup lang="ts">
import { IconApps, IconLoading } from '@arco-design/web-vue/es/icon'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { Message } from '@arco-design/web-vue'
import { debugApp } from '@/services/app.ts'

const route = useRoute()

// 定义交互所需数据
type ChatMessage = {
  role: 'human' | 'ai'
  content: string
}

type DebugApiResponse = {
  code: string
  message: string
  data: {
    content: string
  }
}

const query = ref('')
const messages = ref<ChatMessage[]>([])
const isLoading = ref(false)

const clearMessages=()=>{
  messages.value=[]
}

const send= async()=>{
// 获取用户数据，判断值
  if (!query.value){
    Message.error('用户提问不能为空')
    return
  }
// 上一条请求未结束不能发起新请求
  if (isLoading.value) {
    Message.warning('上一条回复未结束，请稍等')
    return
  }

  try {
    const humanQuery = query.value
    messages.value.push({
      role:'human',
      content:humanQuery
    })
    // 4.清空输入框（教程步骤编号）
    query.value = ''
    isLoading.value=true

    // 5.发起 api 请求（路径、参数与教程截图一致；勿写 url: / body: 标签）
    isLoading.value = true
    // const response = await post<DebugApiResponse>(
    //   `/app/completion`,
    //   {
    //     body: { query: humanQuery },
    //   },
    // )
    const appId = String(route.params.app_id)
    const response = await debugApp(appId,humanQuery)
    const content = response.data.content

    messages.value.push({
      role: 'ai',
      content: content,
    })
  } finally {
    isLoading.value = false
  }

}


</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="flex items-center h-[74px] bg-gray-100 border-b border-gray-200 px-4 shrink-0">
      顶部导航
    </header>

    <div class="flex flex-row flex-1 min-h-0 h-[calc(100vh-74px)]">
      <!-- 左侧编排 -->
      <div class="flex flex-col w-2/3 min-h-0 bg-gray-50 h-full">
        <header
          class="flex items-center h-16 shrink-0 border-b border-gray-200 px-7 text-xl text-gray-700"
        >
          左侧的应用编排
        </header>
        <div class="flex flex-row flex-1 min-h-0">
          <div class="flex-1 border-r border-gray-200 min-h-0">人设与回复</div>
          <div class="flex-1 min-h-0 p-6">应用能力</div>
        </div>
      </div>

      <!-- 右侧预览：上消息滚动，下输入贴底 -->
      <div class="flex flex-col w-1/3 min-h-0 self-stretch overflow-hidden bg-white">
        <header
          class="flex items-center h-16 shrink-0 px-4 text-xl bg-white border-b border-gray-200 shadow-sm"
        >
          右侧的预览(调试与预览)
        </header>
        <div class="flex flex-1 flex-col min-h-0">
<!--          调试对话界面-->
        <div class="flex-1 min-h-0 overflow-y-auto px-6 py-7">
          <!-- 人类消息 -->
          <div class="flex flex-row gap-2 mb-6" v-for="message in messages":key="message.content" >
            <a-avatar v-if="message.role==='human'" :style="{backgroundColor:'#3370ff'}" class="flex-shrink-0" :size="30">ai</a-avatar>
            <a-avatar v-else :style="{backgroundColor:'#00d0b6'}" class="flex-shrink-0" :size="30">
              <IconApps />
            </a-avatar>
            <div class="flex flex-col gap-2">
              <div class="font-semibold text-gray-700">{{message.role==='human'? 'human':'ai聊天机器人'}}</div>
              <div
                v-if="message.role === 'human'"
                class="max-w-max bg-blue-700 text-white border border-blue-800 px-4 py-3 rounded-2xl leading-5"
              >
                {{ message.content }}
              </div>

              <div v-else
                class="bg-gray-100 text-gray-800 border border-gray-200 px-4 py-3 rounded-2xl leading-5"
              >
                {{message.content}}
              </div>

            </div>
          </div>
          <!-- ai 消息 -->
<!--          <div class="flex flex-row gap-2 mb-6">-->
<!--            <a-avatar :style="{backgroundColor:'#00d0b6'}" class="flex-shrink-0" :size="30">-->
<!--              <IconApps />-->
<!--            </a-avatar>-->
<!--            <div class="flex flex-col gap-2">-->
<!--              <div class="font-semibold text-gray-700">aiagent 机器人</div>-->
<!--              <div-->
<!--                class="bg-gray-100 text-gray-800 border border-gray-200 px-4 py-3 rounded-2xl leading-5"-->
<!--              >-->
<!--                请详细解释一下LLM-->
<!--              </div>-->
<!--            </div>-->
<!--          </div>-->
<!--          当没有任何数据-->
          <div v-if="!messages.length" class="mt-[200px] flex flex-col items-center justify-center gap-2" >
            <a-avatar :size=70 shape="square" :style="{backgroundColor:'#00d0b6'}"><icon-apps></icon-apps></a-avatar>
            <div class="text-2xl font-bold text-gray-800">ai聊天机器人</div>
          </div>

<!--          ai加载状态-->
          <div v-if="isLoading" class="flex flex-row gap-2 mb-6">
            <a-avatar :style="{backgroundColor:'#00d0b6'}" class="flex-shrink-0" :size="30">
              <IconApps />
            </a-avatar>
            <div class="flex flex-col gap-2">
              <div class="font-semibold text-gray-700">aiagent 机器人</div>
              <div
                class="bg-gray-100 text-gray-800 border border-gray-200 px-4 py-3 rounded-2xl leading-5"
              >
                <IconLoading />
              </div>
            </div>
          </div>
        </div>
        <!-- 调试对话输入框 -->
        <div class="w-full shrink-0 flex flex-col border-t border-gray-100 bg-white">
          <div class="px-6 pt-3 pb-2 flex items-center gap-4">
<!--            清除消息按钮-->
            <a-button class="flex-shrink-0" type="text" @click="clearMessages">
              <template #icon>
                <icon-empty size="16" :style="{color:'#374151'}"></icon-empty>
              </template>
            </a-button>
<!--      输入框组件-->
            <div class="h-[50px] flex items-center gap-2 px-4 flex-1 border border-gray-200 rounded-full">
              <input type="text" class="flex-1 outline-0" v-model="query" @keyup.enter="send()">
              <a-button type="text" shape="circle">
                <template #icon>
                  <icon-plus-circle size="16" :style="{color:'#374151'}"></icon-plus-circle>
                </template>
              </a-button>

<!--              发起请求-->
              <a-button type="text" shape="circle" @click="send">
                <template #icon>
                  <icon-send size="16" :style="{color:'#1d4ed8'}"></icon-send>
                </template>
              </a-button>

            </div>
          </div>
          <div class="text-center text-gray-500 text-xs pb-3 pt-1">
            内容由AI生成
          </div>
        </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
