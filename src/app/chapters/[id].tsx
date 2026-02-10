import { useState } from 'react'
import { View, Text, StyleSheet, TouchableWithoutFeedback } from 'react-native'
import { useLocalSearchParams } from 'expo-router'

import useFetchData from '@/hooks/useFetchData'
import NetworkError from '@/components/shared/NetworkError'
import Loading from '@/components/shared/Loading'
import { Ionicons } from '@expo/vector-icons'
import ProgressWebView from '@/components/shared/ProgressWebView'
import { Chapter, Course } from '@/utils/type'
import SideMenu, { ReactNativeSideMenuProps } from 'react-native-side-menu-updated'
import Menu from '@/components/chapters/Menu'
import { ReactNode } from 'react'
import { useVideoPlayer, VideoSource, VideoView } from 'expo-video'

// 扩展 SideMenu 的类型定义以包含 children
interface ExtendedSideMenuProps extends ReactNativeSideMenuProps {
  children: ReactNode
}
export default function Chapters() {
    const [isOpen, setIsOpen] = useState(false)
  const apiUrl = process.env.EXPO_PUBLIC_API_URL
  const { id } = useLocalSearchParams()
  const [url, setURL] = useState(`/chapters/${id}`)
  const [infoURI, setInfoURI] = useState(`${apiUrl}/chapters/${id}/info`)
  const { data, loading, error, onReload } = useFetchData(url)
  const { chapter, course, chapters } = data as { chapter: Chapter, course: Course, chapters: Chapter[] }

  // hook 必须在条件判断之前调用
  const player = useVideoPlayer(chapter?.video as VideoSource, (player) => {
    player.loop = false
    player.play()
  })
  // 加载中
  if (loading) {
    return <Loading />
  }

  // 网络错误
  if (error) {
    return <NetworkError onReload={onReload} />
  }

  const onItemSelected = (item: Chapter) => {
    setURL(`/chapters/${item.id}`)
    setInfoURI(`${apiUrl}/chapters/${item.id}/info`)
    setIsOpen(false)
  }
  // 同步打开状态
  const updateMenuState = (menuState: boolean) => {
    setIsOpen(menuState)
  }

  return (
    <SideMenu
      onChange={updateMenuState}
      isOpen={isOpen} 
      menu={<Menu course={course} chapter={chapter} chapters={chapters}
       onItemSelected={onItemSelected}
       disableGestures={true}
       />}
    >
    <View style={styles.container}>
      {/* 视频播放器 */}
      {/* <View style={{ height: 200 }} /> */}
      <VideoView style={styles.video} player={player} allowsPictureInPicture />

      {/* 切换展开按钮 */}
      <TouchableWithoutFeedback onPress={() => setIsOpen(!isOpen)}>
        <View style={styles.sideBarButtonWrapper}>
          <View style={styles.sideBarButton}>
            <Ionicons name={'list'} size={16} color={'#434D58'} style={styles.chaptersIcon} />
            <Text style={styles.chapters}>课程列表</Text>
          </View>
        </View>
      </TouchableWithoutFeedback>

      {/* 章节内容 */}
      <ProgressWebView source={{ uri: infoURI }} />
    </View>
    </SideMenu>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  sideBarButtonWrapper: {
    backgroundColor: '#fff',
    padding: 6,
  },
  sideBarButton: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#D4D1D9',
    width: 95,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
  },
  chapters: {
    textAlign: 'center',
    lineHeight: 32,
    marginLeft: 3,
    fontSize: 12,
  },
  chaptersIcon: {
    textAlign: 'center',
    lineHeight: 32,
  },
  webview: {
    flex: 1,
    backgroundColor: '#fff',
  },
  video: {
    width: '100%',
    height: 275,
  },
})
