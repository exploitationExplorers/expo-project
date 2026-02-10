import { ScrollView, StyleSheet, Alert } from 'react-native'
import { TableView } from 'clwy-react-native-tableview-simple'
import { useSession } from '@/utils/ctx'
import { Section, Cell } from '@/components/settings/TableView'
import { useRouter } from 'expo-router'

export default function Index() {
  const router = useRouter()

  const { session, destroyAccount } = useSession()

  const onDestroyAccount = async () => {
    try {
      await destroyAccount()
      Alert.alert('提示', '您的账户已注销。', [
        {
          text: 'OK',
          onPress: () => {
            router.navigate('/(tabs)/(users)/sign-in')
          },
        },
      ])
    } catch (error) {
      Alert.alert('错误', '注销失败，请稍后重试。')
    }
  }
  return (
    <ScrollView style={styles.container}>
      <TableView>
        <Section>
          <Cell title="Wiki" uri="wikis" />
          <Cell title="常用站点" uri="sites" />
        </Section>

        <Section>
          <Cell title="关于「长乐未央」" uri="about" />
          <Cell title="使用条款" uri="rules" />
          <Cell title="隐私政策" uri="privacy" />
          {/* <Cell title="注销账户" /> */}
          <Cell
            title="App 备案号"
            onPress={() => {
              Alert.alert('备案号', '鄂ICP备13016268号-12A')
            }}
          />
        </Section>

        {session && (
          <Section>
            <Cell
              title="安全退出"
              titleTextColor="#ff9d9d"
              onPress={() => {
                Alert.alert('提示', '确定要退出吗？', [
                  {
                    text: '取消',
                    style: 'cancel',
                  },
                  {
                    text: '确定',
                    onPress: () => {
                      router.navigate('/auth/sign-out')
                    },
                  },
                ])
              }}
            />
             <Cell
            title="注销账户"
            onPress={() => {
              Alert.alert('重要警告', '注销后将无法再次登录，确定要注销吗？', [
                { text: '取消', style: 'cancel' },
                {
                  text: '继续',
                  onPress: () => {
                    Alert.alert('真的注销吗？', '如操作失误，请在7日内联系管理员恢复。', [
                      { text: '取消', style: 'cancel' },
                      { text: '确认注销', onPress: onDestroyAccount, style: 'destructive' },
                    ])
                  },
                  // style: 'destructive',
                },
              ])
            }}
          />
          </Section>
        )}

       
      </TableView>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
  },
})
