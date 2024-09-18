import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import auth from '@react-native-firebase/auth';
import { LoginScreenNavigationProp } from '../styles/types';

interface Props {
  navigation: LoginScreenNavigationProp;
}

const SignUpScreen = ({ navigation }: Props) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ConfirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = () => {   

    if(password !== ConfirmPassword){
      Alert.alert('Password and Confirm Password are not the same!'); 
      return;
    }
      auth()
      .createUserWithEmailAndPassword(email, password)
      .then(() => {
        console.log(email);
        console.log(password);
        Alert.alert('User account created & signed in!');
        navigation.navigate('SignIn');
      })
      .catch(error => {
        if (error.code === 'auth/email-already-in-use') {
          console.log('That email address is already in use!');
        }
        if (error.code === 'auth/invalid-email') {
          console.log('That email address is invalid!');
        }
        if (error) {
          console.log(error.message);
        }

        console.error(error);
      });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        secureTextEntry
        value={ConfirmPassword}
        onChangeText={setConfirmPassword}
      />
      <Button 
        title="Sign Up" 
        onPress={handleSignUp}  // Fonksiyonu burada çağır
      />
      <Button 
        title="Do you have an account? Login" 
        onPress={()=>navigation.navigate('SignIn')}  // Fonksiyonu burada çağır
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
});

export default SignUpScreen;