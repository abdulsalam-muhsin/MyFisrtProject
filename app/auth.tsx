import { useAuth } from '@/lib/auth-context';
import {useRouter} from "expo-router";
import { useState } from 'react';
import {
    View,
    StyleSheet,
    KeyboardAvoidingView, 
    Platform } from 'react-native';
import{Button, Text,TextInput,useTheme}from "react-native-paper"



export default function AuthScreen() {
  const[isSignUp,setIsSignUp]=useState<boolean>(true);
  const[email,setEmail]=useState<string>("");
  const[password,setPassword]=useState<string>("");
  const[error,setError]=useState<string | null>("");

  const theme = useTheme();
  const router = useRouter();


  const {signUp,signIn} = useAuth();
  
  const handleAuth = async() => {
    if(!email || !password){
        setError("Please fill in all fields");
        return;
    }

    if(password.length < 6){
        setError("Password must be at least 6 characters");
        return;
    }
    setError(null);

    if(isSignUp){
        const error = await signUp(email,password);
        if(error){
            setError(error);
            return;
        }
    } else {
        const error = await signIn(email,password)
        if(error){
            setError(error);
            return;
        }

        router.replace("/");

    }

  }


  const SwitchMode =() =>{
    setIsSignUp((prev) => !prev);
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios"?"padding":"height"} style={style.container}>
        <View style={style.content} >
            <Text style={style.title} variant='headlineMedium'>{isSignUp?"Create Account":"Welcome Back"}</Text>

            <TextInput 
            label="Email"
            placeholder="example@gmail.com"
            autoCapitalize="none"
            keyboardType="email-address"
            mode="outlined"
            style={style.textInput}
            onChangeText={setEmail}
            />

            <TextInput 
            label="Password"
            autoCapitalize="none"
            secureTextEntry
            mode="outlined"
            style={style.textInput}
            onChangeText={setPassword}
            />

            {error && <Text style={{color:theme.colors.error}}>{error}</Text>}

            <Button mode="contained" style={style.button} onPress={handleAuth}>
                {isSignUp ? "Sign Up" : "Sign In"}
            </Button>
            <Button mode="text" onPress={SwitchMode} style={style.switchButton}>
                {isSignUp ? "Already have an account? Sign In"
                    : "Don't have an account? Sign Up"}
            </Button>

        </View>
    </KeyboardAvoidingView>
  );
}

const style = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#f5f5f5"
    },
    content:{
        flex:1,
        justifyContent:"center",
        padding:16
    },
    title:{
        textAlign:"center",
        marginBottom:24,
    },
    textInput:{
        marginBottom:16,
    },
    button:{
        marginTop:8,
    },
    switchButton:{
        marginTop:16,
    }
});

