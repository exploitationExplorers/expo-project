import { useEffect, useReducer } from 'react'
import { get } from '../utils/request'

// 初始状态
const initialState = {
  data: {},
  loading: true,
  error: false,
  refreshing: false,
}

// 定义 action 类型
const FETCH_SUCCESS = 'FETCH_SUCCESS'
const FETCH_ERROR = 'FETCH_ERROR'
const SET_DATA = 'SET_DATA'
const RELOAD_START = 'RELOAD_START'
const SET_REFRESHING = 'SET_REFRESHING'
// 定义 reducer 函数
const reducer = (state: typeof initialState, action: { type: string; payload?: any }) => {
  switch (action.type) {
    case FETCH_SUCCESS:
      return {
        ...state,
        loading: false,
        error: false,
        data: action.payload,
      }
    case FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: true,
      }
    case SET_DATA:
      return {
        ...state,
        data: action.payload,
      }
    case RELOAD_START:
      return {
        ...state,
        loading: true,
        error: false,
      }
    case SET_REFRESHING:
      return {
        ...state,
        refreshing: action.payload,
      }
    default:
      return state
  }
}

/**
 * 自定义 Hooks 获取数据
 * @param {string} url - API 请求路径（如 '/articles'）
 * @param params - 查询参数（如 { page: 1, limit: 10 }）
 * @returns {{
 *   data: object,
 *   loading: boolean,
 *   error: boolean,
 *   onReload: (function(*=): Promise<void>),
 * }}
 */

const useFetchData = (url: string, params = {}) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const fetchData = async (): Promise<void> => {
    try {
      const { data } = await get(url, params)
      dispatch({ type: FETCH_SUCCESS, payload: data })
    } catch (error) {
      dispatch({ type: FETCH_ERROR })
    }
  }

  const onReload = async (): Promise<void> => {
    dispatch({ type: RELOAD_START })
    await fetchData()
  }
  const onRefresh = async () => {
    dispatch({ type: SET_REFRESHING, payload: true })
    await fetchData()
  }

  const setData = (data: any) => {
    dispatch({ type: SET_DATA, payload: data })
  }

  useEffect(() => {
    fetchData()
  }, [url, JSON.stringify(params)])

  return {
    ...state,
    onReload,
    setData,
    onRefresh,
  }
}

export default useFetchData
