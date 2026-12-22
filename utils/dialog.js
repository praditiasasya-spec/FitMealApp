import { Alert, Platform } from 'react-native';

// Alert.alert tidak berfungsi di web, jadi dibuat wrapper lintas platform.
export const notify = (title, message) => {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
};

export const confirmDialog = (title, message, onOk, okText = 'Ya') => {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onOk();
  } else {
    Alert.alert(title, message, [
      { text: 'Batal', style: 'cancel' },
      { text: okText, style: 'destructive', onPress: onOk },
    ]);
  }
};
