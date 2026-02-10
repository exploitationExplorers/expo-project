// import { TextInput, StyleSheet, Text, View } from 'react-native';
// import { useState, useEffect } from 'react';
// import Loading from './compoments/shared/Loading';
// import NetworkError from "./compoments/shared/NetworkError";
// import { Course } from './utils/type';
// // import request, {get} from './utils/request';
// // import useFetchData from './hooks/useFetchData';
// import useFetchData from './hooks/useReduceFetchData';
// export default function App() {
//   const [keyword, setKeyword] = useState('');
//   const { data, loading, error, onReload } = useFetchData('/search', { q: keyword });
//   const { courses } = data

//   // 加载中
//   if (loading) {
//     return <Loading/>;
//   }

//   // 网络错误提示
//   if (error) {
//     return <NetworkError title='🤪唉呀妈呀，网坏了，咋回事呢？' onReload={onReload}/>
//   }

//   return (
//     <View style={styles.container}>
//       <Text>您搜索的关键词是：{keyword}</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="请填写要所搜索的课程!"
//         onChangeText={(text) => setKeyword(text)}
//         defaultValue={keyword}
//       />

//       {courses.map((course:Course) => (
//         <Text key={course.id}>{course.name}</Text>
//       ))}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   input: {
//     height: 40,
//     width: 300,
//     margin: 12,
//     padding: 10,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 5,
//   },
// });

import { Text, View, StyleSheet } from 'react-native'
import { createContext, useContext } from 'react'

const themes = {
  light: {
    backgroundColor: '#fff',
    color: '#000',
  },
  dark: {
    backgroundColor: '#000',
    color: '#fff',
  },
}

// 创建一个 context 对象
const ThemeContext = createContext(themes.light)

export default function A() {
  return (
    <ThemeContext.Provider value={themes.dark}>
      <B />
    </ThemeContext.Provider>
  )
}

function B() {
  return <C />
}

function C() {
  // 使用useContext，就能直接读取到A组件中传递过来的value了
  const theme = useContext(ThemeContext)

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <Text style={{ color: theme.color, fontSize: 30 }}>长乐未央</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
