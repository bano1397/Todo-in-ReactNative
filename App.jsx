// // App.js
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // Screens
// import WelcomeScreen from './screens/WelcomeScreen';
// import LoginOptionsScreen from './screens/LoginOptionsScreen';
// import LoginPasswordScreen from './screens/LoginPasswordScreen';
// import LoginEmailScreen from './screens/LoginEmailScreen';
// import LoadingScreen from './screens/LoadingScreen';
// import ProfileFormScreen from './screens/ProfileFormScreen';
// import ProfileFilledScreen from './screens/ProfileFilledScreen';
// import FingerprintScreen from './screens/FingerprintScreen';
// import FingerprintSuccessScreen from './screens/FingerprintSuccessScreen';
// import CalendarScreen from './screens/CalendarScreen';
// import SplashScreen from './screens/SplashScreen';

// const Stack = createNativeStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="Welcome" component={WelcomeScreen} />
//         <Stack.Screen name="LoginOptions" component={LoginOptionsScreen} />
//         <Stack.Screen name="LoginPassword" component={LoginPasswordScreen} />
//         <Stack.Screen name="LoginEmail" component={LoginEmailScreen} />
//         <Stack.Screen name="Loading" component={LoadingScreen} />
//         <Stack.Screen name="ProfileForm" component={ProfileFormScreen} />
//         <Stack.Screen name="ProfileFilled" component={ProfileFilledScreen} />
//         <Stack.Screen name="Fingerprint" component={FingerprintScreen} />
//         <Stack.Screen name="FingerprintSuccess" component={FingerprintSuccessScreen} />
//         <Stack.Screen name="Calendar" component={CalendarScreen} />
//         <Stack.Screen name="Splash" component={SplashScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }






// import React from 'react';
// import ScrollViewExample from './components/ScrollViewExample';
// import FlatListExample from './components/FlatListExample';
// import SectionListExample from './components/SectionListExample';

// export default function App() {
//   const [view, setView] = React.useState('scroll');

//   return (
//     // <ScrollViewExample />
//     // <FlatListExample />
//     <SectionListExample />
//   );
// }





// -----------------------------AsyncStorage -----------------------------------------------------

import React, { useState, useEffect } from 'react';
import {
  SafeAreaView, FlatList, TextInput, Button, View, StyleSheet
} from 'react-native';
import TodoItem from './components/TodoItem';
import { storeTasks, loadTasks } from './utills/storage';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [editTaskId, setEditTaskId] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      const saved = await loadTasks();
      setTasks(saved);
    };
    fetchTasks();
  }, []);

  useEffect(() => {
    storeTasks(tasks);
  }, [tasks]);

  const generateId = () => {
    return Date.now().toString(); // simple numeric ID
  };

  const submitTask = () => {
    if (task.trim() === '') return;

    if (editTaskId) {
      setTasks(prev =>
        prev.map(t =>
          t.id === editTaskId ? { ...t, text: task } : t
        )
      );
      setEditTaskId(null);
    } else {
      const newTask = {
        id: generateId(),
        text: task,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }
    setTask('');
  };

  const toggleStatus = id => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = id => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const editTask = task => {
    setTask(task.text);
    setEditTaskId(task.id);
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        placeholder="Enter Task"
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />
      <Button title={editTaskId ? "Update Task" : "Add Task"} onPress={submitTask} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          <TodoItem
            item={item}
            onDelete={deleteTask}
            onToggleStatus={toggleStatus}
            onEdit={editTask}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, padding: 20,
  },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10,
  }
});
