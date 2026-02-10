import { FlatList, StyleSheet, RefreshControl } from 'react-native'
import { useLocalSearchParams } from 'expo-router'

import NetworkError from '@/components/shared/NetworkError'
import Loading from '@/components/shared/Loading'
import useFetchData from '@/hooks/useFetchData'
import IntroduceInfo from '@/components/courses/IntroduceInfo'
import ChaptersList from '@/components/courses/ChaptersList'
import ContentInfo from '@/components/courses/ContentInfo'
import TeacherInfo from '@/components/courses/TeacherInfo'
import { Chapter, User, Course } from '@/utils/type'

export default function Courses() {
  const { id } = useLocalSearchParams()
  const url = `/courses/${id}`
  const { data, loading, refreshing, onRefresh, error, onReload } = useFetchData(url)
  const { course, user, chapters, liked } = data as { course: Course, user: User, chapters: Chapter[], liked: boolean }

  // 加载中
  if (loading) {
    return <Loading />
  }

  // 网络错误
  if (error) {
    return <NetworkError onReload={onReload} />
  }

  // 章节列表
  const renderItem = ({ item }: { item: Chapter }) => <ChaptersList chapter={item} course={course} user={user} />

  return (
    <FlatList
      style={styles.container}
      data={chapters}
      keyExtractor={(item: Chapter) => item.id.toString()}
      ListHeaderComponent={<IntroduceInfo course={course} />}
      renderItem={renderItem}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => onRefresh(url)}
          tintColor={'#1f99b0'}
        />
      }
      ListFooterComponent={
        <>
          <ContentInfo course={course} liked={liked} />
          <TeacherInfo user={user} />
        </>
      }
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
})
