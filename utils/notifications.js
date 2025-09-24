import * as Notifications from "expo-notifications";
import { Alert } from "react-native";

// Navigation reference for handling notification navigation
let tasksStore = null;
let navigationRef = null;
let notificationListener = null;

// Function to set tasks store reference for validation
export const setTasksStore = (store) => {
  tasksStore = store;
};

// Function to set navigation reference
export const setNavigationRef = (ref) => {
  navigationRef = ref;
};

// Function to check if task exists
const doesTaskExist = (taskId) => {
  if (!tasksStore || !taskId) {
    return false;
  }

  try {
    const state = tasksStore.getState();
    const tasks = state.tasks.tasks || [];
    return tasks.some((task) => task.id === taskId);
  } catch (error) {
    console.error("Error checking if task exists:", error);
    return false;
  }
};

// Configure how notifications are handled when the app is in the foreground
Notifications.setNotificationHandler({
  handleNotification: async (notification) => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const initializeNotifications = async () => {
  try {
    // Request permission for notifications
    const { status } = await Notifications.requestPermissionsAsync();

    if (status !== "granted") {
      return;
    }

    notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        Alert.alert("New Notification", "You have a new notification", [
          {
            text: "OK",
            onPress: () => {
              const taskId = notification.request.content.data?.taskId;
              if (taskId && doesTaskExist(taskId) && navigationRef) {
                navigationRef.navigate("TaskDetail", {
                  taskId: taskId,
                });
              } else {
                console.log("Navigation conditions not met");
              }
            },
          },
        ]);
      }
    );
  } catch (error) {
    console.error("Error adding notification listener:", error);
  }

  // Listen for notification taps when the app is in the background
  try {
    Notifications.addNotificationResponseReceivedListener((response) => {
      // Navigate to specific task if notification has data and task exists
      const taskId = response.notification.request.content.data?.taskId;
      console.log("Notification response received - taskId:", taskId);
      console.log("Navigation ref available:", !!navigationRef);
      console.log("Task exists:", taskId ? doesTaskExist(taskId) : false);

      if (taskId && doesTaskExist(taskId) && navigationRef) {
        console.log("Navigating to TaskDetail with taskId:", taskId);
        navigationRef.navigate("TaskDetail", {
          taskId: taskId,
        });
      } else {
        console.log(
          "Navigation conditions not met for background notification"
        );
      }
    });
  } catch (error) {
    console.error(
      "Error adding notification response received listener:",
      error
    );
  }
  // return token;
};

// Function to send a test notification with navigation
export const sendTestNotification = async (taskId = 1) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Task Reminder",
        body: "Don't forget to complete your tasks!",
        data: { taskId }, // Task ID for navigation
      },
      trigger: null, // Send immediately
    });
  } catch (error) {
    console.error("Error sending notification:", error);
  }
};

// Function to register for push notifications with external services
export const registerForPushNotifications = async () => {
  try {
    const token = await initializeNotifications();
    if (token) {
      // Here you would typically send the token to your backend server
      return token;
    }
  } catch (error) {
    console.error("Error registering for push notifications:", error);
  }
};

// Function to cleanup notification listeners
export const cleanupNotifications = () => {
  if (notificationListener) {
    notificationListener.remove();
    notificationListener = null;
  }
};
