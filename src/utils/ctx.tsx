import { use, createContext, type PropsWithChildren } from 'react'

import { useStorageState } from '@/hooks/useStorageState'

import { useRouter } from 'expo-router'
import { Alert } from 'react-native'

import { post, del, ApiError } from '@/utils/request'
const AuthContext = createContext<{
  signIn: (formParams: Record<string, any>, setLoading: (loading: boolean) => void) => Promise<void>;
  signOut: () => void;
  signUp: (formParams: Record<string, any>, setLoading: (loading: boolean) => void) => Promise<void>;
  destroyAccount: () => void;
  session?: string | null;
  isLoading: boolean;
}>({
  signIn: async () => {},
  signOut: () => null,
  signUp: async () => {},
  destroyAccount: () => null,
  session: null,
  isLoading: false,
});
// Use this hook to access the user info
export function useSession() {
  const value = use(AuthContext)
  if (!value) {
    throw new Error('useSession must be wrapped in a <SessionProvider />');
  }

  return value
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState('session')
  const router = useRouter()
  return (
    <AuthContext.Provider
      value={{
        signIn: async (formParams, setLoading) => {
          // 在这里实现登录逻辑
         try {
          const { data } = await post('/auth/sign_in', formParams)
          await setSession(data.token)
          setLoading(false)
          router.navigate('/(tabs)/(users)')
         } catch (error) {
          // 类型检查：确保是 ApiError 且有 errors 数组
          const errorMessage = error instanceof ApiError && error.errors && error.errors.length > 0
            ? error.errors[0]
            : error instanceof Error
            ? error.message
            : '登录失败，请重试'
          
          Alert.alert(
            '错误',
            errorMessage,
            [
              {
                text: 'OK',
                onPress: () => setLoading(false),
              },
            ],
            { cancelable: false },
          )
         }
        },
        signUp: async (formParams, setLoading) => {
          try {
            const { data } = await post('/auth/sign_up', formParams)
            await setSession(data.token)
            Alert.alert('提示', '您已经注册成功。', [
              {
                text: 'OK',
                onPress: () => {
                  setLoading(false)
                  router.navigate('/users')
                },
              },
            ])
          } catch (error: any) {
            Alert.alert('错误', error.errors[0], [
              {
                text: 'OK',
                onPress: () => setLoading(false),
              },
            ])
          }
        },
        destroyAccount: async () => {
          await del('/users/me')
          await setSession(null)
        },
        signOut: async () => {
          await setSession(null)
        },
        session,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
