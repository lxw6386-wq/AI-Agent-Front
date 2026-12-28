import {post} from '@/utils/request.ts'
import {type DebugAppResponse} from '@/models/app.ts'

export const debugApp = (appId:string,query: string) => {
  return post<DebugAppResponse>(`/app/completion/${appId}`, {
    body: { query },
  })
}

