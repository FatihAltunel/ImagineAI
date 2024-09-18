
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
  Initializer: undefined;
};


export type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignIn'>;
