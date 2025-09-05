import CustomButton from '@/components/CustomButton'
import CustomInput from '@/components/CustomInput'
import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const SignUp = () => {

  return (
   <View className="gap-10 bg-white rounded-lg p-5 mt-5">
      <CustomInput
        placeholder="Enter your full name"
        value=""
        onChangeText={(text) => console.log(text)}
        label="Full Name"
        
      />
      <CustomInput
        placeholder="Enter your email"
        value=""
        onChangeText={(text) => console.log(text)}
        label="Email"
        
      />
      <CustomInput
        placeholder="Enter your password"
        value=""
        onChangeText={(text) => console.log(text)}
        label="Password"
        secureTextEntry={true}

      />

      <CustomButton title="Sign Up" onPress={() => console.log("Sign Up Pressed")} />


      <View className=" justify-center mt-5 flex-row gap-2">
        <Text className="base-regular text-gray-100">Already have an account?</Text>
        <Link href={"/sign-in"}>
          <Text className="base-bold text-primary">Sign In</Text>
        </Link>
      </View>
    </View>
  )
}

export default SignUp

const styles = StyleSheet.create({})