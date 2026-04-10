import { Tabs } from "expo-router";
import Entypo from '@expo/vector-icons/Entypo';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';



export default function RootLayout() {
  return (
  <Tabs screenOptions={{
    
    headerStyle:{backgroundColor:"f5f5f5"},
    headerShadowVisible:false,
    tabBarStyle:{
      backgroundColor:"f5f5f5",
      borderTopWidth:0,
      elevation:0,
      shadowOpacity:0,
    },
    tabBarActiveTintColor:"#6200ee",
    tabBarInactiveTintColor:"#666666"
  }}>
    
    <Tabs.Screen name="index" options={{ title: "Today's Habits" ,tabBarIcon:({color,size})=>(
      <MaterialCommunityIcons name="calendar-today" size={size} color={color} />
    )
      
      }} />
    
    <Tabs.Screen name="profile" options={{ title: "Profile" ,tabBarIcon:({color})=>(<AntDesign name="profile" size={24} color={color} />)}} />

    <Tabs.Screen name="login" options={{ title: "Login" ,tabBarIcon:({color})=>(<Entypo name="login" size={24} color={color} />)}} />
  </Tabs>
  );
}
