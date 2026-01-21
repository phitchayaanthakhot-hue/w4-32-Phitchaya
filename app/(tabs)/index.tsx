import AsyncStorage from "@react-native-async-storage/async-storage"
import { useState,useEffect } from "react"
import { View,Text,TextInput,Button,StyleSheet } from "react-native"


export default function Home(){
  const [username, setusername] = useState("")
  const [savedUsername,setSavedusername] = useState("")

  useEffect(()=> {
    loadUsername()
  },[])
  
async function saveUsername (){
  await AsyncStorage.setItem("username",username)
  setSavedusername(username)
  setusername('')
}

async function loadUsername(){
  const value = await AsyncStorage.getItem('username')
  setSavedusername(value!.toString)
}
async function removeUsername(){
  await AsyncStorage.removeItem('username')
  setSavedusername('')
}



  return(
    <View style={styles.container}>
      <Text style={styles.texts}>ผู้ใช้งานปัจจุบัน  : {savedUsername}</Text>
      <TextInput
      placeholder="กรอกชื่อผู้ใช้"
      style={styles.input}
      value={username}
      onChangeText={setusername}
      />
      <Button title="บันทึก" onPress={saveUsername}/>
      <Button title="ลบ"onPress={removeUsername}/>
    </View>
  )
}

const styles = StyleSheet.create({
  input : {
    borderWidth : 1,
    width : "80%"
  },
  texts : {
    fontSize : 18,
    fontWeight : "700"
  },
  
  container : {
    flex : 1 ,
    justifyContent : "center",
    alignItems: "center",
    gap : 10
  }
})