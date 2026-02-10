import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    RefreshControl,
    TouchableWithoutFeedback,
  } from 'react-native'
  import { Section, TableView } from 'clwy-react-native-tableview-simple'
  import { Link } from 'expo-router'
  import { Image } from 'expo-image'
  
  import Loading from '@/components/shared/Loading'
  import NetworkError from '@/components/shared/NetworkError'
  import useFetchData from '@/hooks/useFetchData'
  import { Cell } from '@/components/(tabs)/users/TabView'
import { User } from '@/utils/type'
import { PropsWithChildren } from 'react'
  
  export default function Me(props: PropsWithChildren<{ tabLabel: string }>) {
    const url = '/users/me'
    const { data, loading, refreshing, error, onRefresh, onReload } = useFetchData(url)
    const { user } = data as { user: User }
  
    // 加载中
    if (loading) {
      return <Loading />
    }
  
    // 网络错误
    if (error) {
      return <NetworkError onReload={onReload} />
    }
  
    return (
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => onRefresh(url)}
            tintColor={'#1f99b0'}
          />
        }
      >
        <View style={styles.infoSection}>
          <View>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          </View>
  
          <View style={styles.information}>
            <Text style={styles.name}>{user.nickname}</Text>
            <Text style={styles.info}>学籍编号：{user.id}</Text>
            <View style={[styles.badgeWrapper, { backgroundColor: `${user.roleColor}` }]}>
              <Text style={styles.badgeName}>{user.roleName}</Text>
            </View>
            <Text style={styles.info}>{user.company}</Text>
          </View>
        </View>
  
        <Link
          href={{
            pathname: '/users/edit',
            params: {
              nickname: user.nickname,
              sex: user.sex,
              company: user.company,
              bio: user.bio,
            },
          }}
          asChild
        >
          <TouchableWithoutFeedback>
            <View style={styles.editWrapper}>
              <Text style={styles.edit}>个人信息变更</Text>
            </View>
          </TouchableWithoutFeedback>
        </Link>
  
        <TableView>
          <Section>
            <Cell title="电子邮箱" detail={user.email} />
            <Cell title="性别" detail={user.sexName} />
            <Cell title="公司" detail={user.company} />
            <Cell
              title="自我介绍"
              detail={user.bio}
              contentContainerStyle={{
                alignItems: 'flex-start',
                height: 'auto',
              }}
              detailTextStyle={{
                color: '#000',
                textAlign: 'left',
                fontSize: 13,
                fontWeight: '300',
                width: '80%',
              }}
            />
          </Section>
        </TableView>
      </ScrollView>
    )
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
    },
    infoSection: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
    },
    information: {
      marginLeft: 20,
    },
    name: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
    },
    badgeWrapper: {
      borderRadius: 2,
      width: 60,
      height: 16,
      marginBottom: 5,
    },
    badgeName: {
      fontSize: 10,
      lineHeight: 16,
      textAlign: 'center',
      color: '#fff',
    },
    info: {
      color: '#383A3D',
      fontSize: 12,
      marginBottom: 5,
    },
    editWrapper: {
      marginTop: 26,
      marginRight: 15,
      alignSelf: 'flex-end',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#1f99b0',
      width: 120,
      height: 20,
      borderRadius: 2,
      backgroundColor: 'transparent',
    },
    edit: {
      textAlign: 'center',
      fontSize: 12,
      color: '#1f99b0',
    },
  })
  