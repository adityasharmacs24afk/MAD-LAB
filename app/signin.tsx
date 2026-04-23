import React from 'react';
import { View } from 'react-native';
import SignIn from '../components/SignIn';

const SignInScreen = () => {
  const handleSignIn = (email: string, password: string) => {
    // TODO: Implement sign in logic
    console.log('Sign in:', email, password);
  };

  return (
    <View style={{ flex: 1 }}>
      <SignIn onSignIn={handleSignIn} />
    </View>
  );
};

export default SignInScreen;
