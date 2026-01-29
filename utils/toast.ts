import Toast from "react-native-simple-toast";

const toast = (message: string) => {
  return Toast.showWithGravity(message, Toast.SHORT, Toast.BOTTOM, {
    tapToDismissEnabled: true,
  });
};

export default toast;
