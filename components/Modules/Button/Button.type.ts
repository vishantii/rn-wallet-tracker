import { TextStyle, ViewStyle } from "react-native";

interface ButtonProps {
  children: React.ReactNode;
  style?: ViewStyle;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
}

interface ButtonContextValue {
  disabled?: boolean;
  textStyle?: TextStyle;
  iconColor?: string;
}

interface LabelProps {
  children: React.ReactNode;
  textStyle?: TextStyle;
}

interface IconProps {
  name: string;
  size: number;
  color: string;
  iconStyle?: TextStyle;
}

export { ButtonProps, ButtonContextValue, LabelProps, IconProps };
