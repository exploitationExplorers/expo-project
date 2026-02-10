import { useEvent } from 'expo'
import { useVideoPlayer, VideoSource, VideoView } from 'expo-video'
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useEffect, useRef, useState } from 'react'
import * as ScreenOrientation from 'expo-screen-orientation'
import { setStatusBarHidden } from 'expo-status-bar'
import * as NavigationBar from 'expo-navigation-bar'
import { useNavigation } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import Slider from '@react-native-community/slider'
import * as Device from 'expo-device'
import { useSafeAreaFrame } from 'react-native-safe-area-context'

export default function VideoPlayer({ videoSource }: { videoSource: VideoSource }) {
  const navigation = useNavigation()
  const [inFullscreen, setInFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const controlsTimeout = useRef<NodeJS.Timeout | null>(null)
  const isTablet = Device.deviceType === Device.DeviceType.TABLET // 判断是否为平板
  const { width, height } = useSafeAreaFrame()

  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = false
    player.timeUpdateEventInterval = 0.1
  })

  // 监听播放状态
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing })

  // 监听总时长
  const { duration } = useEvent(player, 'sourceLoad', {
      duration: player.duration as number,
      videoSource: null,
      availableVideoTracks: [],
      availableSubtitleTracks: [],
      availableAudioTracks: []
  })

  // 监听时间更新
  const { currentTime } = useEvent(player, 'timeUpdate', {
    currentTime: player.currentTime as number,
    currentLiveTimestamp: 0,
    currentOffsetFromLive: 0,
    bufferedPosition: 0
  })

  // 视频加载后，自动开始播放
  useEffect(() => {
    if (duration) {
      player.play()
    }
  }, [duration, player])

  // 监听视频时长和播放进度
  useEffect(() => {
    if (player && currentTime >= duration) {
      player.currentTime = 0
      player.pause()
    }
  }, [currentTime, duration, player])

  // 格式化时间
  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  // 重置控制条隐藏倒计时
  const resetControlsTimer = () => {
    if (controlsTimeout.current) {
      clearTimeout(controlsTimeout.current)
    }
    controlsTimeout.current = setTimeout(() => {
      setShowControls(false)
    }, 5000)
  }

  // 控制条显示/隐藏
  const toggleControls = () => {
    setShowControls(!showControls)
    if (showControls) {
      resetControlsTimer()
    }
  }

  // 监听控制条显示状态
  useEffect(() => {
    if (showControls) {
      resetControlsTimer()
    }

    return () => {
      if (controlsTimeout.current) {
        clearTimeout(controlsTimeout.current)
      }
    }
  }, [showControls])

  // 处理播放/暂停
  const togglePlayPause = () => {
    if (player) {
      if (isPlaying) {
        player.pause()
      } else {
        player.play()
      }
      resetControlsTimer()
    }
  }

  // 处理进度条变化
  const onSlidingComplete = (value: number) => {
    if (player && !isNaN(value) && duration) {
      player.currentTime = value * duration
      resetControlsTimer()
    }
  }

  // 全屏
  const enterFullscreen = async () => {
    setStatusBarHidden(true, 'fade')
    navigation.setOptions({ headerShown: false })
    Platform.OS === 'android' && (await NavigationBar.setVisibilityAsync('hidden'))
    setInFullscreen(true)
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT)
    resetControlsTimer()
  }

  // 退出全屏
  const exitFullscreen = async () => {
    setStatusBarHidden(false, 'fade')
    navigation.setOptions({ headerShown: true })
    Platform.OS === 'android' && (await NavigationBar.setVisibilityAsync('visible'))
    setInFullscreen(false)
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)
    resetControlsTimer()
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.videoContainer} activeOpacity={1} onPress={toggleControls}>
        <VideoView
          style={[
            {
              width,
              height: inFullscreen ? height : (width / 16) * 9,
            },
            isTablet && {
              ...(inFullscreen ? { width: '100%', height: '100%' } : { height: height * 0.4 }),
            },
          ]}
          nativeControls={false}
          player={player}
          // allowsFullscreen
          allowsPictureInPicture
        />

        {/*这里有错误，要被fullscreenOptions代替，另外顶部多加的全屏没挡住，回头修改*/}

        {showControls && (
          <View style={styles.controls}>
            <TouchableOpacity onPress={togglePlayPause} style={styles.controlButton}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={24} color="white" />
            </TouchableOpacity>

            <Text style={styles.timeText}>{formatTime(currentTime)}</Text>

            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={1}
              value={duration ? currentTime / duration : 0}
              onSlidingComplete={onSlidingComplete}
              minimumTrackTintColor="#FFFFFF"
              maximumTrackTintColor="#666666"
              thumbTintColor="#FFFFFF"
              tapToSeek={true}
            />

            <Text style={styles.timeText}>{formatTime(duration)}</Text>

            <TouchableOpacity
              onPress={inFullscreen ? exitFullscreen : enterFullscreen}
              style={styles.controlButton}
            >
              <Ionicons name={inFullscreen ? 'close' : 'resize'} size={24} color="white" />
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  videoContainer: {
    position: 'relative',
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  controlButton: {
    padding: 5,
  },
  slider: {
    flex: 1,
    marginHorizontal: 10,
    height: 40,
  },
  timeText: {
    color: 'white',
    fontSize: 12,
    marginHorizontal: 5,
  },
})
