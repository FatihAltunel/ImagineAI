
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


export type RootStackParamList = {
  Login: undefined;
  Home: { userName: string };
};


export type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;
