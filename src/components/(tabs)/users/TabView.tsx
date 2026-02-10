import { Cell as DefaultCell } from 'clwy-react-native-tableview-simple'
import { PropsWithChildren } from 'react'

export function Cell(props: React.ComponentProps<typeof DefaultCell>) {
  const { title, detail } = props

  return (
    <DefaultCell
      title={title}
      detail={detail}
      cellStyle="RightDetail"
      contentContainerStyle={{ alignItems: 'flex-start', height: 32 }}
      backgroundColor={'#fff'}
      titleTextStyle={{
        fontSize: 13,
        fontWeight: '300',
        color: '#333',
      }}
      rightDetailColor="#383A3D"
      detailTextStyle={{
        color: '#000',
        textAlign: 'right',
        fontSize: 13,
        fontWeight: '300',
        width: '80%',
      }}
      detailTextProps={{
        numberOfLines: 0,
      }}
      {...props}
    />
  )
}
