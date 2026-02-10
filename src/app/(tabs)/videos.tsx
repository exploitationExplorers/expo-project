import { StyleSheet } from 'react-native'
import ScrollableTabView, { ScrollableTabBar } from 'clwy-expo-scrollable-tab-view'

import useFetchData from '@/hooks/useFetchData'
import Loading from '@/components/shared/Loading'
import NetworkError from '@/components/shared/NetworkError'
import CoursesList from '@/components/shared/CoursesList'
import { Category } from '@/utils/type'

export default function Index() {
  const url = '/categories'
  const { data, loading, error, onReload } = useFetchData(url)
  const { categories } = data as { categories: Category[] }

  // 加载中
  if (loading) {
    return <Loading />
  }

  // 网络错误
  if (error) {
    return <NetworkError onReload={onReload} />
  }

  // 根据分类数据生成页面
  const pages = categories.map((item: Category) => (
    <CoursesList key={item.id.toString()} tabLabel={item.name} url={`/categories/${item.id}`} />
  ))

  // 如果没有数据，返回空
  if (!pages || categories.length === 0) {
    return null
  }

  return (
    <ScrollableTabView
      style={styles.container}
      initialPage={0}
      renderTabBar={() => <ScrollableTabBar />}
      tabBarUnderlineStyle={styles.barUnderLine}
      tabBarBackgroundColor={'#fff'}
      tabBarInactiveTextColor={'#777'}
      tabBarActiveTextColor={'#000'}
      tabBarTextStyle={styles.barText}
    >
      {pages}
    </ScrollableTabView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  barUnderLine: {
    backgroundColor: '#1f99b0',
    height: 2,
  },
  barText: {
    fontWeight: '400',
  },
})
