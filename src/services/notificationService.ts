import { Alert } from 'react-native';

export const sendSystemNotification = async (
  title: string,
  body: string,
  enableSound: boolean = true
) => {
  if (body) {
    Alert.alert(title, body);
  }
};
