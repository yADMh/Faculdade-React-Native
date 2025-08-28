import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import ReposScreen from '../screens/ReposScreen';
import RepoDetailsScreen from '../screens/RepoDetailsScreen';
import IssuesScreen from '../screens/IssuesScreen';
import IssueDetailsScreen from '../screens/IssueDetailsScreen';
import CreateIssueScreen from '../screens/CreateIssueScreen';
import LoginScreen from '../screens/LoginScreen';
import UserInfoScreen from '../screens/UserInfoScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login"> 
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="UserInfo" component={UserInfoScreen} /> 
        <Stack.Screen name="Repos" component={ReposScreen} />
        <Stack.Screen name="RepoDetails" component={RepoDetailsScreen} />
        <Stack.Screen name="Issues" component={IssuesScreen} />
        <Stack.Screen name="IssueDetails" component={IssueDetailsScreen} />
        <Stack.Screen name="CreateIssue" component={CreateIssueScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
