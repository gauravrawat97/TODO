import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React, { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import TaskDetailScreen from "./screens/TaskDetailScreen";
import TaskListScreen from "./screens/TaskListScreen";
import { store } from "./store/store";
import {
  cleanupNotifications,
  registerForPushNotifications,
  setNavigationRef,
  setTasksStore,
} from "./utils/notifications";

const Stack = createStackNavigator();

export default function App() {
  const hasInitialized = useRef(false);

  useEffect(() => {
    // Only initialize once
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      setTasksStore(store);
      registerForPushNotifications();
    }

    // Cleanup listeners when component unmounts
    return () => {
      cleanupNotifications();
    };
  }, []);

  return (
    <Provider store={store}>
      <NavigationContainer ref={(ref) => setNavigationRef(ref)}>
        <Stack.Navigator
          initialRouteName="TaskList"
          screenOptions={{
            headerStyle: {
              backgroundColor: "#007AFF",
            },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
          }}
        >
          <Stack.Screen
            name="TaskList"
            component={TaskListScreen}
            options={{ title: "My Tasks" }}
          />
          <Stack.Screen
            name="TaskDetail"
            component={TaskDetailScreen}
            options={{ title: "Task Detail" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
