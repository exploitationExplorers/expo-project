// @ts-ignore - urlcat 模块类型声明问题
import urlcat from 'urlcat'
import * as SecureStore from 'expo-secure-store'
import { router } from 'expo-router'
import { Alert } from 'react-native'
/**
 * HTTP 方法类型
 */
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

/**
 * 请求配置选项
 */
interface RequestOptions {
  /** HTTP 方法，默认为 GET */
  method?: HttpMethod
  /** URL 查询参数 */
  params?: Record<string, any>
  /** 请求体数据 */
  body?: Record<string, any> | any
}

/**
 * API 错误响应
 */
interface ApiErrorResponse {
  message?: string
  errors?: string[]  // 后端返回的是字符串数组
}

/**
 * 自定义错误类
 */
class ApiError extends Error {
  status: number
  errors?: string[]  // 后端返回的是字符串数组

  constructor(message: string, status: number, errors?: string[]) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

/**
 * 基础请求函数
 * @param {string} url - API 请求路径（如 '/articles'）
 * @param {RequestOptions} [options] - 请求配置项
 * @returns {Promise<T>} 返回解析后的JSON数据
 *
 * @example
 * // 基础调用示例
 * request('/articles').then(data => console.log(data))
 *
 * @example
 * // 带查询参数的 GET 请求
 * request('/articles', {
 *   params: { page: 1, limit: 10 }
 * })
 *
 * @example
 * // POST 请求
 * // 提交表单数据
 * request('/auth/sign_in', {
 *   method: 'POST',
 *   body: { login: 'user', password: '123123' }
 * })
 */
const request = async <T = any>(
  url: string,
  { method = 'GET', params, body }: RequestOptions = {},
): Promise<T> => {
  // 完整的接口地址
  const apiUrl = process.env.EXPO_PUBLIC_API_URL
  console.log(apiUrl, 'apiUrl')

  if (!apiUrl) {
    throw new Error('EXPO_PUBLIC_API_URL 环境变量未配置')
  }

  const requestUrl = urlcat(apiUrl, url, params)


   const session = await SecureStore.getItemAsync('session')
  const auth = session ? { Authorization: `Bearer ${session}` } : {}

  // 请求头
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...auth
  }

  const config: RequestInit = {
    method,
    headers,
    ...(body && { body: JSON.stringify(body) }),
  }
  

  const response = await fetch(requestUrl, config)
  
  if (!response.ok) {
    // 待完成：登录超时处理
    if (response.status === 401) {
      Alert.alert('提示', '登录超时，请重新登录！', [
        {
          text: 'OK',
          onPress: async () => {
            router.navigate('/auth/sign-out')
          },
        },
      ])
    }
    const errorData: ApiErrorResponse | null = await response.json().catch(() => null)

    const errorMessage = errorData?.message || `请求失败: ${response.status}`
    const error = new ApiError(errorMessage, response.status, errorData?.errors)

    throw error
  }

  return await response.json()
}

export default request

/**
 * GET 请求
 * @param {string} url - 请求地址
 * @param {object} [params] - 查询参数
 * @returns {Promise<T>} 返回解析后的JSON数据
 *
 * @example
 * // 基本 GET 请求
 * get('/articles').then(data => console.log(data))
 *
 * @example
 * // 带查询参数的 GET 请求
 * get('/articles', { page: 1, limit: 10 })
 */
export const get = <T = any>(url: string, params?: Record<string, any>): Promise<T> =>
  request<T>(url, { method: 'GET', params })

/**
 * POST 请求
 * @param {string} url - 请求地址
 * @param {object} body - 请求体数据
 * @returns {Promise<T>} 返回解析后的 JSON 数据
 *
 * @example
 * // 提交表单数据
 * post('/auth/sign_in', { login: 'user', password: '123123' })
 */
export const post = <T = any>(url: string, body?: Record<string, any> | any): Promise<T> =>
  request<T>(url, { method: 'POST', body })

/**
 * PUT 请求
 * @param {string} url - 请求地址
 * @param {object} body - 请求体数据
 * @returns {Promise<T>} 返回解析后的 JSON 数据
 *
 * @example
 * // 更新数据
 * put('/users/info', { nickname: 'clwy', company: '长乐未央公司' })
 */
export const put = <T = any>(url: string, body?: Record<string, any> | any): Promise<T> =>
  request<T>(url, { method: 'PUT', body })

/**
 * PATCH 请求
 * @param {string} url - 请求地址
 * @param {object} body - 请求体数据
 * @returns {Promise<T>} 返回解析后的 JSON 数据
 *
 * @example
 * // 部分更新数据
 * 注意：本项目无任何接口使用 PATCH
 */
export const patch = <T = any>(url: string, body?: Record<string, any> | any): Promise<T> =>
  request<T>(url, { method: 'PATCH', body })

/**
 * DELETE 请求
 * @param {string} url - 请求地址
 * @returns {Promise<T>} 返回解析后的 JSON 数据
 *
 * @example
 * // 注销用户
 * del('/users/me')
 */
export const del = <T = any>(url: string): Promise<T> => request<T>(url, { method: 'DELETE' })

// 导出类型供外部使用
export { ApiError }
export type { RequestOptions, HttpMethod, ApiErrorResponse }
