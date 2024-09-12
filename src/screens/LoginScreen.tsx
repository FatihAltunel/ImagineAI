import * as React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { TextInput } from 'react-native-paper';
import { LoginScreenNavigationProp } from "../styles/types";

interface Props {
    navigation: LoginScreenNavigationProp;
  }

function LoginScreen({ navigation }: Props) {
  const [userName, onChangeuserName] = React.useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ImagineAI!</Text>
      <TextInput style={styles.textInput}
        label="Please type your Username"
        onChangeText={onChangeuserName}
        value={userName}
        mode='outlined'
      />
      <Button
        title="Login"
        onPress={() => navigation.navigate('Home', { userName })}
      />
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
    borderRadius: 20,
    
  }
});

export default LoginScreen;

