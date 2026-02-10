import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'

export default function Details() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>这里是详情页</Text>

      <TouchableOpacity onPress={() => router.navigate('/details')}>
        <Text style={styles.buttonText}>再次跳转（navigate）</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/details')}>
        <Text style={styles.buttonText}>强制推入（push）</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>返回（back）</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#4f9df7',
  },
  buttonText: {
    marginTop: 20,
    fontSize: 25,
    color: '#ff7f6f',
  },
  backText: {
    marginTop: 20,
    fontSize: 25,
    color: '#67c1b5',
  },
})
