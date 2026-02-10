import { StyleSheet } from 'react-native'
import ScrollableTabView, { ScrollableTabBar } from 'clwy-expo-scrollable-tab-view'

import Me from '@/components/(tabs)/users/Me'
import CoursesList from '@/components/shared/CoursesList'

export default function Index() {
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
      <Me tabLabel="我的主页" />
      <CoursesList tabLabel={'点赞的课程'} url={'/likes'} />
    </ScrollableTabView>
  )
}

const styles = StyleSheet.create({
  container: {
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
