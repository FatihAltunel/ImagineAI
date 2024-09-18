import React from 'react';
import {
  Alert,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Button,
} from 'react-native';

import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../styles/types';
import { LoginScreenNavigationProp } from '../styles/types';
import auth from '@react-native-firebase/auth';

type HomeScreenRouteProp = RouteProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

const SignOut = ({ navigation }: Props) => {
  auth()
  .signOut()
  .then(() => {
    navigation.navigate('SignIn')
    Alert.alert('User signed out succesfully!');
  });
}


function HomeScreen({navigation}: { route: HomeScreenRouteProp, navigation: LoginScreenNavigationProp }): React.JSX.Element {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar/>
        <View
          style={[
            styles.container,
            {
              // Try setting `flexDirection` to `"row"`.
              flexDirection: 'column',
              margin:0,
              padding:0,
            },
          ]}>
          <View style={styles.sectionTitle}>
            <Text style={styles.sectionText}>Merhaba</Text>
          </View>
          <View style={{flex: 2, backgroundColor: 'darkorange'}} />
          <View style={{flex: 3, backgroundColor: 'green'}} />
        </View>
        <Button
        title="Create an AI Image"
        onPress={() => Alert.alert('AI Image Creating...')}
        />
        <Button
        title="Sign Out"
        onPress={() => SignOut({ navigation })}
        />
      </SafeAreaView>
    );
  }

const styles = StyleSheet.create({
  safeArea:{
    flex: 1,
    padding:0,
    margin:0,
  },
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    flex:1,
    backgroundColor:'#e0afa0',
    justifyContent:'center',//y-axis
    alignItems:'center'//x-axis
  },
  sectionText:{
    color:"#f4f3ee",
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
  container: {
    flex: 1,
    padding: 20,
  },
});

export default HomeScreen;