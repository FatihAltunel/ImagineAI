import * as React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { TextInput } from 'react-native-paper';
import { LoginScreenNavigationProp } from "../styles/types";
import auth from '@react-native-firebase/auth';

interface Props {
    navigation: LoginScreenNavigationProp;
  }

function SignInScreen({ navigation }: Props) {
  const [password, onChangePassword] = React.useState('');
  const [email, setEmail] = React.useState('');


  const handleLogin = () => {
    auth()
      .signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        // Kullanıcı oturum açtı
        console.log('User signed in!', userCredential);
        Alert.alert('Login Successful!');
        // Kullanıcı oturum açtıktan sonra istediğiniz sayfaya yönlendirin
        navigation.navigate('Home');
      })
      .catch((error) => {
        // Hata yakalanırsa
        const errorMessage = error.message;
        console.log(error);
        Alert.alert('Login Failed', errorMessage);
      });
    }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ImagineAI!</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.textInput}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={onChangePassword}
      />
      <View style={styles.button}>
        <Button
          title="Login"
          onPress={handleLogin}
        />
      </View>
      <View style={styles.button}>
        <Button
          title="If you don't have an account, Sign Up"
          onPress={() => navigation.navigate('SignUp')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  textInput:{
    height:50,
    width:250,
    margin:10,
    marginBottom:20,
  },
  button:{
    margin:10,
  }
});

export default SignInScreen;

