import { useState } from 'react'
import { View, StyleSheet } from 'react-native'
import { WebView, WebViewProps } from 'react-native-webview'
import * as WebBrowser from 'expo-web-browser'

import Loading from '@/components/shared/Loading'
import { WebViewSourceUri } from 'react-native-webview/lib/WebViewTypes'
/**
 * 进度条
 * @param props
 */
interface ProgressBarProps {
  progress: number
}

const ProgressBar = (props: ProgressBarProps) => {
  const width = `${props.progress * 100}%` as const

  return <View style={[styles.loadingBar, { width }]} />
}

/**
 * 带加载中和进度条的 WebView
 * @param props
 */
export default function ProgressWebView(props: WebViewProps) {
  const [progress, setProgress] = useState(0)
  /**
   * 超链接拦截
   * @param request
   * @returns {boolean}
   */
  const onShouldStartLoadWithRequest = (request: { url: string }): boolean => {
    // props.source.uri 是 WebView 初始加载的地址
    // request.url 是点击链接后，要访问的地址
    // 如果相同，则表示允许使用 WebView 加载
    const sourceUri = props.source as WebViewSourceUri
    if (sourceUri?.uri === request.url) {
      return true
    }

    // 否则，用 WebBrowser 在外部浏览器中打开链接
    void WebBrowser.openBrowserAsync(request.url)
    return false
  }
  return (
    <View style={styles.container}>
      <ProgressBar progress={progress} />

      <WebView
        userAgent="clwy-app"
        startInLoadingState={true}
        renderLoading={() => <Loading />}
        // 加载进度，值为 0...1 之间（含有小数）
        onLoadProgress={({ nativeEvent }) => {
          setProgress(nativeEvent.progress)
        }}
        onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
        {...props}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingBar: {
    backgroundColor: '#1f99b0',
    height: 2,
  },
})
