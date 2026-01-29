export const LIGHT_MODE_COLORS = [
  "#E0E7FF", // Light Indigo
  "#DBEAFE", // Light Blue
  "#E0F2FE", // Light Sky
  "#CCFBF1", // Light Teal
  "#DCFCE7", // Light Green
  "#ECFCCB", // Light Lime
  "#FEF3C7", // Light Amber
  "#FFEDD5", // Light Orange
  "#FEE2E2", // Light Red
  "#FCE7F3", // Light Pink
  "#F3E8FF", // Light Purple
];

export const DARK_MODE_COLORS = [
  "#1E1B4B", // Dark Indigo
  "#1E3A8A", // Dark Blue
  "#0C4A6E", // Dark Sky
  "#134E4A", // Dark Teal
  "#14532D", // Dark Green
  "#365314", // Dark Lime
  "#78350F", // Dark Amber
  "#7C2D12", // Dark Orange
  "#7F1D1D", // Dark Red
  "#831843", // Dark Pink
  "#581C87", // Dark Purple
];

export const getAvatarName = (name: string) => {
  const splitted = name.split(" ") || [];
  const first = splitted?.at(0) || "S",
    last = splitted?.at(-1) || "S";
  return `${first?.at(0)}${last?.at(
    splitted.length > 1 ? 0 : 1
  )}`.toUpperCase();
};
