import { View, Text, Image, StyleSheet, FlatList } from 'react-native'

const Demo = [
  {id:1,name:"mayank",email:"mayank@gmail,com"},
  {id:2,name:"harsh",email:"harsh@gmail,com"},
  {id:3,name:"priyanshu",email:"priyanshu@gmail,com"},
  {id:4,name:"dipanshu",email:"dipanshuk@gmail,com"},
  {id:5,name:"rishu",email:"rishu@gmail,com"},
  {id:6,name:"krish",email:"krish@gmail,com"},
  {id:7,name:"prince",email:"prince@gmail,com"},
  {id:8,name:"nishant",email:"nishant@gmail,com"},
  {id:9,name:"anand",email:"anand@gmail,com"},
  {id:10,name:"golu",email:"golu@gmail,com"},
  {id:11,name:"sudhanshu",email:"sudhanshu@gmail,com"},
  {id:12,name:"vikky",email:"vikky@gmail,com"},
  {id:13,name:"sachin",email:"sachin@gmail,com"},
  {id:14,name:"krishu",email:"krishu@gmail,com"},
  {id:15,name:"ratandip",email:"ratandip@gmail,com"},
  {id:16,name:"pradip",email:"pradip@gmail,com"},
  {id:17,name:"pradip",email:"pradip@gmail,com"},
  {id:18,name:"chotu",email:"chotu@gmail,com"},
  {id:19,name:"rohit",email:"rohitk@gmail,com"},
  {id:20,name:"evofox",email:"evofox@gmail,com"},
]

const User = () => {
  return (
    <View style={styles.container}>
      <FlatList
      data={Demo}
      renderItem={({item})=>(
      <View style={styles.card} >
        <Image source={require('../assets/image.png')} style={{height:50,width:50,borderRadius:50}} />
        <Text >{item.name}</Text>
        <Text>{item.email}</Text>
      </View>
      )}
      // keyExtractor={item=>item.id}
      ItemSeparatorComponent={<View style={{height:10}} />}
      numColumns={2}
      columnWrapperStyle={{gap:10,justifyContent:"space-evenly"}}
      />
    </View>
  )
}

export default User

const styles = StyleSheet.create({
  button:{backgroundColor:"yellow",
    padding:10,
    alignItems:"center",
    borderRadius:20,
    margin:10
  },
  container:{
    paddingTop:60,
    // height:"100%",
    flex:1,
    padding:10
  },
  text:{
    fontSize:20,
    fontWeight:"bold"

  },
  card:{
    backgroundColor:"grey",
    padding:10,
    width:150,
    borderRadius:20,
    alignItems:"center",

  },
})