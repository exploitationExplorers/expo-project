// import { Stack, useRouter } from 'expo-router'
// import { MaterialCommunityIcons } from '@expo/vector-icons'
// import { TouchableOpacity, View } from 'react-native'

// /**
//  * 模态页关闭按钮组件
//  */
// function CloseButton() {
//   const router = useRouter()

//   return (
//     <View style={{ width: 30 }}>
//       <TouchableOpacity onPress={() => router.dismiss()}>
//         <MaterialCommunityIcons name="close" size={30} color="#1f99b0" />
//       </TouchableOpacity>
//     </View>
//   )
// }

// export default function Layout() {
//   return (
//     <Stack
//       screenOptions={{
//         title: '', // 默认标题为空
//         headerTitleAlign: 'center', // 安卓标题栏居中
//         animation: 'slide_from_right', // 安卓使用左右切屏
//         headerTintColor: '#1f99b0', // 导航栏中文字、按钮、图标的颜色
//         // 标题组件的样式
//         headerTitleStyle: {
//           fontWeight: '400',
//           color: '#2A2929',
//           fontSize: 16,
//         },
//         headerBackButtonDisplayMode: 'minimal', // 设置返回按钮只显示箭头，不显示文字
//       }}
//     >
//       {/* Tabs */}
//       <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

//       {/* Cards */}
//       <Stack.Screen name="articles/index" options={{ title: '通知' }} />
//       <Stack.Screen name="settings/index" options={{ title: '设置' }} />
//       <Stack.Screen name="courses/[id]" options={{ title: '课程详情' }} />
//       <Stack.Screen name="search/index" options={{ title: '搜索' }} />

//       {/* Modal */}
//       <Stack.Screen
//         name="teachers/[id]"
//         options={{
//           presentation: 'modal', // fullScreenModal
//           animation: 'slide_from_bottom', // 从底部滑入，适配安卓
//           title: '老师详情',
//           headerLeft: () => <CloseButton />,
//         }}
//       />
//     </Stack>
//   )
// }

import { Stack } from 'expo-router'

import screenOptions from '@/options/screenOptions'
import tabOptions from '@/options/tabOptions'
import ModalCloseButton from '@/components/shared/ModalCloseButton'
import { SessionProvider } from '@/utils/ctx'
import { SplashScreenController } from '@/utils/splash'
export default function Layout() {
  return (
 <SessionProvider>
  <SplashScreenController />

    <Stack screenOptions={screenOptions}>
      {/* Tabs */}
      <Stack.Screen name="(tabs)" options={tabOptions as Record<string, any>} />

      {/* Cards */}
      <Stack.Screen name="articles/index" options={{ title: '通知' }} />
      <Stack.Screen name="settings/index" options={{ title: '设置' }} />
      <Stack.Screen name="courses/[id]" options={{ title: '课程详情' }} />
      <Stack.Screen name="search/index" options={{ title: '搜索' }} />
      {/* <Stack.Screen name="auth/sign-out" options={{ title: '退出登录' }} /> */}

      {/* Modal */}
      <Stack.Screen
        name="teachers/[id]"
        options={{
          presentation: 'modal',
          title: '老师详情',
          headerLeft: () => <ModalCloseButton />,
          animation: 'slide_from_bottom',
          }}
        />
      </Stack>
    </SessionProvider>
  )
}
