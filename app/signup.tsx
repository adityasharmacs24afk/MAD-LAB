import React from 'react';
import { View } from 'react-native';
import SignUp from '../components/SignUp';

const SignUpScreen = () => {
  const handleSignUp = (email: string, password: string) => {
    // TODO: Implement sign up logic
    console.log('Sign up:', email, password);
  };

  return (
    <View style={{ flex: 1 }}>
      <SignUp onSignUp={handleSignUp} />
    </View>
  );
};

export default SignUpScreen;
