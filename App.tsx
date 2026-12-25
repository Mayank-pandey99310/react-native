import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator, useAnimatedHeaderHeight } from '@react-navigation/native-stack';
import { Screen } from 'react-native-screens';
import Home from './src/screens/home'
import User from './src/screens/users'
import Login from './src/screens/login'
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()
import FontAwesom from 'react-native-vector-icons/dist/FontAwesome';
import Entypo from 'react-native-vector-icons/dist/Entypo';

const TabNavigator = ()=>{
  return (
    <Tab.Navigator initialRouteName='Login' screenOptions={{ tabBarActiveTintColor:'red' 
    , animation:'fade',
     tabBarTransparent:true,
    //  headerTransparent:true
    headerTintColor:'red'
     }}  >
      <Tab.Screen name='Home' component={Home} options={{tabBarActiveTintColor:'red',tabBarIcon:({color})=>(<FontAwesom name="home" size={20} color={color} />)}} />
      <Tab.Screen name='Login' component={Login} options={{tabBarActiveTintColor:'red',tabBarIcon:({color})=>(<Entypo name="login" size={20} color={color} />)}}  />
      <Tab.Screen name='Users' component={User} options={{tabBarActiveTintColor:'red',tabBarIcon:({color})=>(<FontAwesom name="users" size={20} color={color} />)}}  />
    </Tab.Navigator>
  )
}

// const StackNavigator=()=>{
//   return (
//     <Stack.Navigator initialRouteName='Login'  >
//       <Stack.Screen 
//         name='Home'
//         component={Home}
//         options={{title:'home screen',headerStyle:{backgroundColor:'yellow'}}} />
//       <Stack.Screen
//        name='Users'
//         component={User}
//         options={{title:' users',headerStyle:{backgroundColor:'yellow'}}} />
//       <Stack.Screen 
//       name='Login'
//        component={Login}
//        options={{title:'Login  screen',headerStyle:{backgroundColor:'yellow'}}} />
//     </Stack.Navigator>
//   )
// }

const App = () => {
  return (
    <NavigationContainer>
      {/* <StackNavigator/> */}
      <TabNavigator/>
    </NavigationContainer>
  )
}

export default App