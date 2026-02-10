import { Link, LinkProps } from 'expo-router'
import { Image } from 'expo-image'
import { SimpleLineIcons } from '@expo/vector-icons'
import { StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native'
import { HeaderTitleProps } from '@react-navigation/elements'

/**
 * 导航栏 Logo 组件
 */
function LogoTitle(props: React.PropsWithChildren) {
  return (
    <Image style={styles.logo} contentFit="contain" source={require('@/assets/logo-light.png')} />
  )
}

/**
 * 导航栏按钮组件
 * @param props
 */

interface HeaderButtonProps {
  name: string
  href: string
  style: StyleProp<ViewStyle>
}
function HeaderButton(props: HeaderButtonProps & LinkProps) {
  const { name, ...rest } = props

  return (
    <Link asChild {...rest}>
      <TouchableOpacity>
        <SimpleLineIcons
          size={20}
          color="#1f99b0"
          name={name as keyof typeof SimpleLineIcons.glyphMap}
        />
      </TouchableOpacity>
    </Link>
  )
}

export default function tabOptions() {
  return {
    headerTitleAlign: 'center', // 安卓标题栏居中
    headerTitle: (props: HeaderTitleProps) => <LogoTitle {...props} />,
    headerLeft: () => <HeaderButton name="bell" href="/articles" style={styles.headerButton} />,
    headerRight: () => (
      <>
        <HeaderButton
          name="magnifier"
          href="/search"
          style={[styles.headerButton, styles.searchButton]}
        />
        <HeaderButton name="options" href="/settings" style={styles.headerButton} />
      </>
    ),
  }
}

const styles = StyleSheet.create({
  logo: {
    width: 135,
    height: 35,
  },
  headerButton: {
    padding: 8,
  },
  searchButton: {
    marginRight: 10,
  },
})
