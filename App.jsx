import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Text style={styles.text}>Hulululu</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  text: {
    fontSize: 25,
    fontWeight: 800,
    color: "black"
  }
})