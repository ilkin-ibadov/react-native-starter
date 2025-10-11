import { View, ActivityIndicator } from 'react-native'

const Loading = () => {
  return (
    <View className="w-screen h-screen bg-black/30 items-center justify-center absolute z-10 top-0 left-0">
      <ActivityIndicator size="large" color="red"/>
    </View>
  )
}

export default Loading