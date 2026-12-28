// 基础响应数据格式
export type BaseResponse<T> = {
  code: string
  message: string
  data: T
}

//基础分页
export type BasePaginatorResponse<T> = BaseResponse<{
  list: T[]
  paginator: {
    total_page: number
    total_record: number
    current_page: number
    page_size: number
  }
}>
