import { useState } from 'react'
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native'

import { get } from '@/utils/request'

/**
 * 加载更多 Hook
 * @param {string} url - 请求地址
 * @param {string} key - 数据字段名（如 'articles', 'courses'）
 * @param {object} data - 数据
 * @param {function} setData - 设置数据的函数
 */
export default function useLoadMore(
  url: string,
  key: string,
  data: object,
  setData: (data: any) => void,
) {
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)

  /**
   * 触底加载更多处理函数
   * - 防止重复请求
   * - 自动页码管理
   * - 自动判断是否有更多数据
   */
  const onEndReached = async (): Promise<void> => {
    if (loading) return
    if (!hasMore) return

    // 开始加载，页面数 + 1
    setLoading(true)
    const nextPage = page + 1
    setPage(nextPage)

    try {
      // 请求接口
      const { data } = await get(url, { page: nextPage })

      // 如果没有更多数据，设置 hasMore 为 false
      // 如果有数据，添加到 data 里
      if (data[key].length === 0) {
        setHasMore(false)
      } else {
        setData((prevData: any) => ({
          [key]: [...prevData[key], ...data[key]],
        }))
      }
    } finally {
      setLoading(false)
    }
  }

  /**
   * 加载更多底部组件
   * 根据状态显示不同的提示信息：
   * - 加载中：显示指示器和加载中...
   * - 无更多数据：显示没有更多了
   * - 可加载：显示上拉加载更多
   */
  const LoadMoreFooter = () => {
    let message
    if (loading) {
      message = '加载中...'
    } else if (!hasMore) {
      message = '没有更多了'
    } else {
      message = '上拉加载更多'
    }

    return (
      <View style={styles.container}>
        {loading && <ActivityIndicator size="small" color="#1f99b0" />}
        <Text style={styles.message}>{message}</Text>
      </View>
    )
  }

  return { onEndReached, LoadMoreFooter }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 20,
  },
  message: {
    fontSize: 13,
    marginHorizontal: 16,
  },
})
