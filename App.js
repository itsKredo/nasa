import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import your screen components
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';
import KidsHomeScreen from './screens/KidsHomeScreen';
import KidsDashboardScreen from './screens/KidsDashboardScreen';
import ParentsHomeScreen from './screens/ParentsHomeScreen';  
import ParentsDashboardScreen from './screens/ParentsDashboardScreen';
import GrownUpDashboardScreen from './screens/GrownUpDashboardScreen';
import GrownUpHomeScreen from './screens/GrownUpHomeScreen'; 
import KidsSettingsScreen from './screens/KidsSettingsScreen';
import KidsProfileScreen from './screens/KidsProfileScreen';
import AlertParentsScreen from './screens/AlertParentsScreen';
import KidsLogHistoryScreen from './screens/KidsLogHistoryScreen';

// Parents Settings and Profile Screens
import ParentsSettingsScreen from './screens/ParentsSettingsScreen';
import ParentsProfileScreen from './screens/ParentsProfileScreen';
import SwitchProfileScreen from './screens/SwitchProfileScreen';  
import GrownUpProfileScreen from './screens/GrownUpProfileScreen';  

// Support Screen (new)
import SupportScreen from './screens/SupportScreen';  // Import the SupportScreen

// Calming Tools Screen (new)
import CalmingToolsScreen from './screens/CalmingToolsScreen';  // Import the new calming tools screen

// Grown Up Settings Screen (new)
import GrownUpSettingsScreen from './screens/GrownUpSettingsScreen';  // Import the GrownUpSettingsScreen

// Grown Up History Screen (new)
import GrownUpHistoryScreen from './screens/GrownUpHistoryScreen';  // Import the GrownUpHistoryScreen

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        {/* Authentication Screens */}
        <Stack.Screen 
          name="SignUp" 
          component={SignUpScreen} 
          options={{ title: 'Sign Up' }} 
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Login' }} 
        />
        
        {/* Kids Screens */}
        <Stack.Screen 
          name="KidsHome" 
          component={KidsHomeScreen} 
          options={{ title: 'Kids Home' }} 
        />
        <Stack.Screen 
          name="KidsDashboard" 
          component={KidsDashboardScreen} 
          options={{ title: 'Kids Dashboard' }} 
        />
        <Stack.Screen 
          name="KidsSettings" 
          component={KidsSettingsScreen} 
          options={{ title: 'Kids Settings' }} 
        />
        <Stack.Screen 
          name="KidsProfile" 
          component={KidsProfileScreen} 
          options={{ title: 'Kids Profile' }} 
        />
        <Stack.Screen 
          name="AlertParents" 
          component={AlertParentsScreen} 
          options={{ title: 'Alert Parents' }} 
        />
        <Stack.Screen 
          name="KidsLogHistory" 
          component={KidsLogHistoryScreen} 
          options={{ title: 'Kids Log History' }} 
        />
        
        {/* Parents Screens */}
        <Stack.Screen 
          name="ParentsHome" 
          component={ParentsHomeScreen} 
          options={{ title: 'Parents Home' }} 
        />
        <Stack.Screen 
          name="ParentsDashboard" 
          component={ParentsDashboardScreen} 
          options={{ title: 'Parents Dashboard' }} 
        />

        {/* Parents Settings and Profile */}
        <Stack.Screen 
          name="ParentsSettings" 
          component={ParentsSettingsScreen} 
          options={{ title: 'Parents Settings' }} 
        />
        <Stack.Screen 
          name="ParentsProfile" 
          component={ParentsProfileScreen} 
          options={{ title: 'Parents Profile' }} 
        />

        {/* Grown Up Screens */}
        <Stack.Screen 
          name="GrownUpDashboard" 
          component={GrownUpDashboardScreen} 
          options={{ title: 'Grown Up Dashboard' }} 
        />
        <Stack.Screen 
          name="GrownUpHome" 
          component={GrownUpHomeScreen} 
          options={{ title: 'Grown Up Home' }} 
        />

        {/* Grown Up Profile Screen */}
        <Stack.Screen 
          name="GrownUpProfile" 
          component={GrownUpProfileScreen}  
          options={{ title: 'Grown Up Profile' }} 
        />

        {/* Add the Switch Profile Screen for Parents */}
        <Stack.Screen 
          name="SwitchProfile" 
          component={SwitchProfileScreen} 
          options={{ title: 'Switch Child Profile' }} 
        />

        {/* Support Screen */}
        <Stack.Screen 
          name="Support" 
          component={SupportScreen} 
          options={{ title: 'Support' }} 
        />

        {/* Calming Tools Screen */}
        <Stack.Screen 
          name="CalmingTools" 
          component={CalmingToolsScreen} 
          options={{ title: 'Calming Tools' }} 
        />

        {/* Grown Up Settings Screen (newly added) */}
        <Stack.Screen 
          name="GrownUpSettings" 
          component={GrownUpSettingsScreen} 
          options={{ title: 'Grown Up Settings' }} 
        />

        {/* Grown Up History Screen (newly added) */}
        <Stack.Screen 
          name="GrownUpHistory" 
          component={GrownUpHistoryScreen} 
          options={{ title: 'Grown Up History' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
