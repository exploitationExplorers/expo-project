import { useRouter } from 'expo-router'
import { Section as DefaultSection, Cell as DefaultCell } from 'clwy-react-native-tableview-simple'

/**
 * 封装 Section
 * @param props
 */
export function Section(props) {
  return (
    <DefaultSection
      hideSurroundingSeparators={true}
      roundedCorners={true}
      sectionPaddingTop={20}
      separatorInsetRight={'18'}
      separatorTintColor={'#ddd'}
      {...props}
    />
  )
}

/**
 * 封装 Cell
 * @param props
 */
export function Cell(props) {
  const { uri, onPress, ...rest } = props
  const router = useRouter()
  const baseUrl = 'https://clwy.cn'

  // 导航到详情页
  const navigateToDetail = () => {
    if (!uri) return

    router.push({
      pathname: '/settings/[uri]',
      params: {
        title: rest?.title,
        uri: `${baseUrl}/${uri}`,
      },
    })
  }

  return (
    <DefaultCell
      accessory="DisclosureIndicator"
      titleTextStyle={{ textAlign: 'left', fontSize: 17 }}
      titleTextColor="#67c1b5"
      contentContainerStyle={{ height: 55 }}
      backgroundColor="#fff"
      onPress={onPress || navigateToDetail}
      {...rest}
    />
  )
}
