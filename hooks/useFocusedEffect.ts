import { useFocusEffect } from "expo-router";
import { useCallback } from "react";

export function useFocusedEffect(callback: () => void, args: any[]) {
  useFocusEffect(useCallback(callback, args));
}
