import { useState } from 'react'
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native'
import { useRouter, Stack, useLocalSearchParams } from 'expo-router'
import { Cell, Section, TableView } from 'clwy-react-native-tableview-simple'
import RadioGroup from 'react-native-radio-buttons-group'
import { put } from '@/utils/request'
import FormLoading from '@/components/shared/Loading'

export default function Edit() {
  const router = useRouter()
  const url = '/users/info'
  const { nickname, sex, company, bio } = useLocalSearchParams()
  const [loading, setLoading] = useState(false)
  const [formParams, setFormParams] = useState({ nickname, sex, company, bio })
  const radioButtons = [
    {
      id: '0',
      label: '男性',
      value: '0',
      size: 16,
      color: '#1f99b0',
    },
    {
      id: '1',
      label: '女性',
      value: '1',
      size: 16,
      color: '#1f99b0',
    },
    {
      id: '2',
      label: '未选择',
      value: '2',
      size: 16,
      color: '#1f99b0',
      containerStyle: { marginRight: 0 },
    },
  ]

  /**
   * 提交表单
   */
  const handleSubmit = async () => {
    try {
      setLoading(true)
      await put(url, formParams)
      Alert.alert('提示', '修改成功，请下拉刷新个人信息。', [
        {
          text: 'OK',
          onPress: () => {
            setLoading(false)
            router.back()
          },
        },
      ])
    } catch (err: any) {
      Alert.alert('错误', err.errors[0], [
        {
          text: 'OK',
          onPress: () => setLoading(false),
        },
      ])
    }
  }

  return (
    <>
      {loading && <FormLoading />}
      <ScrollView style={styles.container}>
        <Stack.Screen
          options={{
            headerRight: () => (
              <TouchableOpacity onPress={handleSubmit}>
                <Text style={styles.submit}>保存</Text>
              </TouchableOpacity>
            ),
          }}
        />
        <TableView>
          <Section header="基本信息">
            <Cell
              backgroundColor={'#fff'}
              cellContentView={
                <View style={styles.content}>
                  <Text style={styles.title}>昵称</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="昵称"
                    value={formParams.nickname as string}
                    onChangeText={(nickname) => setFormParams({ ...formParams, nickname })}
                  />
                </View>
              }
            />
            <Cell
              backgroundColor={'#fff'}
              cellContentView={
                <View style={styles.content}>
                  <Text style={styles.title}>性别</Text>
                  <RadioGroup
                    radioButtons={radioButtons}
                    layout="row"
                    containerStyle={styles.radioContainer}
                    labelStyle={styles.radioLabel}
                    selectedId={formParams.sex as string}
                    onPress={(sex) => setFormParams({ ...formParams, sex })}
                  />
                </View>
              }
            />
            <Cell
              backgroundColor={'#fff'}
              cellContentView={
                <View style={styles.content}>
                  <Text style={styles.title}>公司・学校名</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="公司・学校名"
                    value={formParams.company as string}
                    onChangeText={(company) => setFormParams({ ...formParams, company })}
                  />
                </View>
              }
            />
          </Section>

          <Section header="自我介绍">
            <Cell
              backgroundColor={'#fff'}
              contentContainerStyle={styles.textareaContainer}
              cellContentView={
                <TextInput
                  style={styles.textarea}
                  placeholder="自我介绍"
                  multiline
                  value={formParams.bio as string}
                  onChangeText={(bio) => setFormParams({ ...formParams, bio })}
                />
              }
            />
          </Section>
        </TableView>
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 15,
    backgroundColor: '#fff',
  },
  submit: {
    color: '#1f99b0',
    fontSize: 18,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    textAlign: 'right',
    fontSize: 16,
  },
  radioContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  radioLabel: {
    fontSize: 16,
    marginLeft: 6,
    color: '#000',
  },
  textareaContainer: {
    paddingRight: 0,
  },
  textarea: {
    fontSize: 16,
    textAlignVertical: 'top',
    paddingTop: 15,
    paddingBottom: 15,
    paddingRight: 10,
    height: 128,
    lineHeight: 20,
    color: '#000',
  },
})
