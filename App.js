import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import EditScreen from './screens/EditScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [tasks, setTasks] = useState([
    { id: '1', emoji: '🛒', description: 'Buy Groceries', completed: true },
    { id: '2', emoji: '🏦', description: 'Go to Bank', completed: true },
    { id: '3', emoji: '🧺', description: 'Do Laundry', completed: false },
  ]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#7C3AED' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '900', fontSize: 20 },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="Home" options={{ title: '✨ Daily Quest Board' }}>
          {(props) => <HomeScreen {...props} tasks={tasks} />}
        </Stack.Screen>

        <Stack.Screen name="Add" options={{ title: '🚀 New Quest' }}>
          {(props) => <AddScreen {...props} tasks={tasks} setTasks={setTasks} />}
        </Stack.Screen>

        <Stack.Screen name="Edit" options={{ title: '✏️ Tweak Quest' }}>
          {(props) => <EditScreen {...props} tasks={tasks} setTasks={setTasks} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}