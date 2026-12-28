import { apiPrefix ,httpCode} from '@/config/config.ts'
import { Message } from '@arco-design/web-vue'

// 接口超时100s
const TIME_OUT = 100000

console.log('api前缀', apiPrefix)

const baseFetchOptions = {
  method: 'GET',
  mode: 'cors',
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
  },
  redirect: 'follow'
}

type FetchOptionType = Omit<RequestInit, 'body'> & {
  params?: Record<string, any>
  body?: BodyInit | Record<string, any> | null,
}

const baseFetch = <T>(url: string, fetchOption: FetchOptionType): Promise<T> => {
  const options:typeof baseFetchOptions&FetchOptionType=Object.assign(
    {},
    baseFetchOptions,
    fetchOption,
  )
  const prefix = String(apiPrefix).replace(/\/$/, '')
  const path = url.startsWith('/') ? url : `/${url}`
  let urlWithPrefix = `${prefix}${path}`

  const {method,params,body}=options

  if (method==='GET'&&params){
    const paramsArray:string[]=[]
    Object.keys(params).forEach(key=>{
      paramsArray.push(`${key}=${encodeURIComponent(params[key])}`)
    })
    if (urlWithPrefix.search(/\?/) === -1) {
      urlWithPrefix+=`?${paramsArray.join('&')}`
    }else {
      urlWithPrefix+=`&${paramsArray.join('&')}`
    }

    delete options.params
  }


  if (body){
    options.body=JSON.stringify(body)
  }

  return Promise.race([
    new Promise((resolve,reject)=>{
      setTimeout(()=>{
        reject("接口已超时")
      },TIME_OUT)
    }),
    new Promise((resolve, reject) => {
      globalThis.fetch(urlWithPrefix,options as RequestInit).then(async (res)=>{
        const json=await res.json()
        if (json.code===httpCode.success){
          resolve(json)
        }else {
          Message.error(json.message)
          reject(new Error(json.message))
        }
        // resolve(res.json())
      }).catch((err)=>{
        Message.error(err.message)
        reject(err)
      })
    })
  ]) as Promise<T>

}


export const request=<T>(url:string ,options={})=>{
  return baseFetch<T>(url,options)
}

export const get=<T>(url:string,options={})=>{
  return request<T>(url,Object.assign({},options,{method:'GET'}))
}

export const post=<T>(url:string,options={})=>{
  return request<T>(url,Object.assign({},options,{method:'POST'}))
}
