import { useSession } from '@/utils/ctx'
import Loading from '@/components/shared/Loading'
import { useRouter } from 'expo-router'
import { useEffect } from 'react'

export default function SignOut() {
  const { signOut } = useSession()
  const router = useRouter()

  const handleLogout = async () => {
    await signOut()
   // 退出登录后跳到登录页
   router.navigate('/(tabs)/(users)/sign-in')
  }

  useEffect(() => {
    console.log('退出登录');
    
    void handleLogout()
  }, [])

  return <Loading />
}
