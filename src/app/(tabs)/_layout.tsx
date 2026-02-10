import { Tabs, Link, LinkProps } from 'expo-router'
import { Image } from 'expo-image'
import { SimpleLineIcons } from '@expo/vector-icons'
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native'
import { IconProps } from '@expo/vector-icons/build/createIconSet'
import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs'
import { Platform } from 'react-native'
/**
 * 导航栏 Logo 组件
 */
// function LogoTitle(props: React.PropsWithChildren) {
//   return (
//     <Image
//       style={styles.logo}
//       contentFit="contain"
//       source={require('../../assets/logo-light.png')}
//     />
//   )
// }

/**
 * 导航栏按钮组件
 * @param props
 */

interface HeaderButtonProps {
  name: string
  href: string
  style: StyleProp<ViewStyle>
}
// function HeaderButton(props: HeaderButtonProps & LinkProps) {
//   const { name, ...rest } = props

//   return (
//     <Link asChild {...rest}>
//       <TouchableOpacity>
//         <SimpleLineIcons
//           size={20}
//           color="#1f99b0"
//           name={name as keyof typeof SimpleLineIcons.glyphMap}
//         />
//       </TouchableOpacity>
//     </Link>
//   )
// }

/**
 * TabBar 图标组件
 * @param props
 */
function TabBarIcon(props: React.PropsWithChildren<IconProps<string>>) {
  return (
    <SimpleLineIcons
      size={25}
      name={props.name as keyof typeof SimpleLineIcons.glyphMap}
      color={props.color}
    />
  )
}

export default function TabLayout() {
  // return (
  //   <Tabs
  //     screenOptions={{
  //       headerTitleAlign: 'center', // 安卓标题栏居中
  //       headerTitle: (props) => <LogoTitle {...props} />,
  //       headerLeft: () => <HeaderButton name="bell" href="/articles" style={styles.headerLeft} />,
  //       headerRight: () => (
  //         <>
  //           <HeaderButton name="magnifier" href="/search" style={styles.headerRight} />
  //           <HeaderButton name="options" href="/settings" style={styles.headerRight} />
  //         </>
  //       ),
  //       tabBarActiveTintColor: '#1f99b0', // 设置 TabBar 选中项的颜色
  //       // Android 取消水波纹效果
  //       tabBarButton: (props) => (
  //         <TouchableOpacity
  //           {...(props as TouchableOpacityProps)}
  //           activeOpacity={1}
  //           style={[props.style, { backgroundColor: 'transparent' }]}
  //         />
  //       ),
  //     }}
  //   >
  //     <Tabs.Screen
  //       name="index"
  //       options={{
  //         title: '发现',
  //         tabBarIcon: ({ color }) => <TabBarIcon name="compass" color={color} />,
  //       }}
  //     />
  //     <Tabs.Screen
  //       name="videos"
  //       options={{
  //         title: '视频课程',
  //         tabBarIcon: ({ color }) => <TabBarIcon name="camrecorder" color={color} />,
  //       }}
  //     />
  //     <Tabs.Screen
  //       name="users"
  //       options={{
  //         title: '我的',
  //         tabBarIcon: ({ color }) => <TabBarIcon name="user" color={color} />,
  //       }}
  //     />
  //   </Tabs>

  // )
  // iOS 使用原生液态玻璃 Tabs
  if (Platform.OS === 'ios') {
    return (
      <NativeTabs tintColor="#1f99b0" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger name="index">
          <Label>发现</Label>
          <Icon sf={{ default: 'play.house', selected: 'play.house.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="videos">
          <Icon sf={{ default: 'video', selected: 'video.fill' }} />
          <Label>视频课程</Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="(users)">
          <Icon sf={{ default: 'person', selected: 'person.fill' }} />
          <Label>我的</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    )
  }

  // Android 使用传统 JavaScript Tabs
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#1f99b0' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: '发现',
          tabBarIcon: ({ color }) => <TabBarIcon name="compass" color={color} />,
        }}
      />
      <Tabs.Screen
        name="videos"
        options={{
          title: '视频课程',
          tabBarIcon: ({ color }) => <TabBarIcon name="camrecorder" color={color} />,
        }}
      />
      <Tabs.Screen
        name="(users)"
        options={{
          title: '我的',
          tabBarIcon: ({ color }) => <TabBarIcon name="user" color={color} />,
        }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  logo: {
    width: 130,
    height: 30,
  },
  headerLeft: {
    marginLeft: 15,
  },
  headerRight: {
    marginRight: 15,
  },
})
