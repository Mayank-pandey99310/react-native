import { View, Text, StyleSheet,TextInput, TouchableHighlight, Alert } from 'react-native'
import React, { useState } from 'react'
import Home from './home'


const Login = ({navigation}) => {

const [userName,setUserName] = useState('')
const [submitedUserName,setSubmitedUserName] = useState('')
const [password,setPassword] = useState('')
const [submitedPassword,setSubmitedPassword] = useState('')

const handelSubmit=()=>{
  setSubmitedUserName(userName)
  setSubmitedPassword(password)
  setUserName('')
  setPassword('')
  Alert.alert("login sucessfull")
  navigation.navigate('Home',{userName:userName})
}

  return (
    <View style={styles.container}  >
      <Text style={styles.text} >Log In</Text>
      <TextInput style={styles.textInput} value={userName} onChangeText={setUserName} placeholder='Enter your userName' />
      <TextInput style={styles.textInput} value={password}  onChangeText={setPassword}  placeholder='Enter your password' />
    <TouchableHighlight style={styles.button} onPress={handelSubmit} >
         <Text>Log In </Text>
    </TouchableHighlight>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
   container:{
    paddingTop:60,
    flex:1,
    padding:10,
    alignItems:"center",
    justifyContent:"center",
    gap:10,
    backgroundColor:'#777676'
  },
  text:{
    color:"white",
    fontSize:20,
    fontWeight:"bold"
  },
  textInput:{
    borderWidth:1,
    width:"90%",
    borderRadius:20,
    padding:10,
    
  },
  button:{backgroundColor:"yellow",
    padding:10,
    alignItems:"center",
    borderRadius:20,
    margin:10
  },
})