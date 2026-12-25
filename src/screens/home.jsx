import { View, Text, Image , Button, TouchableOpacity, Alert, TouchableHighlight,Pressable, SafeAreaView, StyleSheet, useColorScheme} from 'react-native'
import React from 'react'
import Login from "./login"
import Users from "./users"

const Home = ({navigation}) => {
  // console.log(userName)
  const theme = useColorScheme()
  const isDark = theme == 'dark'
  const bgColor = isDark?'black':'white'
  const textColor = isDark?'white':'black'
  return (
    <SafeAreaView style={[styles.container,{backgroundColor:bgColor}]}>
      <Text style={[styles.text,{color:textColor}]} >Welcome! </Text>
      <Text style={[styles.text,{color:textColor}]} >fefeferfe</Text>
      <Button title='Login' onPress={()=>navigation.navigate('Login')}  ></Button>
      <TouchableOpacity style={{backgroundColor:"green",padding:10}} onPress={()=>navigation.navigate('Users')} >
        <Text>Users </Text>
      </TouchableOpacity>

      <TouchableHighlight style={{backgroundColor:"green",padding:10}} onPress={()=>{Alert.alert("pressed!!")}} >
        <Text>button </Text>
      </TouchableHighlight>

      <TouchableOpacity style={{backgroundColor:"green",padding:10}} onPress={()=>{Alert.alert("pressed!!")}} >
        <Text>button </Text>
      </TouchableOpacity>
    <Pressable style={styles.button} onPress={()=>{Alert.alert("pressable!!")}} >
    <Text>press me</Text>
    </Pressable>
    </SafeAreaView>
  )
}

export  default Home

const styles = StyleSheet.create({
  button:{backgroundColor:"yellow",
    padding:10,
    alignItems:"center",
    borderRadius:20,
    margin:10
  },
  container:{
    paddingTop:60,
    height:"100%",
  },
  text:{
    fontSize:20,
    fontWeight:"bold"

  },
})