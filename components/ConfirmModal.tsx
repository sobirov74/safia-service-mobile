// components/ConfirmModal.tsx
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { ReactNode } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { MainButton } from "./Button";
import Typography, { Weight } from "./Typography";

interface ConfirmModalProps {
  /** Whether the modal is visible */
  visible: boolean;
  /** The question or prompt text to show */
  title: string;
  /** Called when the user confirms (e.g. presses “Yes”) */
  onConfirm: () => void;
  /** Called when the user cancels (e.g. presses “No” or backdrop) */
  onCancel?: () => void;
  /** Text for the confirm button (default: “Yes”) */
  confirmText?: string;
  /** Text for the cancel button (default: “No”) */
  cancelText?: string;
  children?: ReactNode;
  /** Optional styles to override the button container */
  style?: {
    container?: object;
    modalBox?: object;
    title?: object;
    button?: object;
    confirmButton?: object;
    cancelButton?: object;
    confirmText?: object;
    cancelText?: object;
  };
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  visible,
  title,
  onConfirm,
  onCancel,
  confirmText = "Yes",
  cancelText = "No",
  style = {},
  children,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return (
    <Modal
      animationType="fade"
      transparent
      statusBarTranslucent
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={[styles.backdrop, style.container]}>
        <Pressable style={styles.flexible} onPress={onCancel} />

        <View
          style={[
            styles.modalBox,
            style.modalBox,
            {
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            },
          ]}
        >
          <Typography weight={Weight.bold} style={[styles.title, style.title]}>
            {title}
          </Typography>

          {children}

          <View style={styles.buttonsRow}>
            <MainButton
              onPress={onConfirm}
              style={{ flex: 1 }}
              title={confirmText}
              variant="primary"
            />

            {onCancel && (
              <MainButton
                style={{ flex: 1 }}
                onPress={onCancel}
                title={cancelText}
                variant="secondary"
              />
            )}
          </View>
        </View>

        <Pressable style={styles.flexible} onPress={onCancel} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  flexible: {
    flex: 1,
  },
  modalBox: {
    marginHorizontal: "auto",
    padding: 20,
    borderRadius: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    alignItems: "center",
    maxWidth: 500,
    width: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  buttonsRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    gap: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: "center",
  },
  confirmButton: {
    backgroundColor: "#D4AF37", // gold
  },
  cancelButton: {
    backgroundColor: "#F0F0F0",
  },
  confirmText: {
    color: "white",
    fontWeight: "500",
  },
  pressed: {
    opacity: 0.75,
  },
});
