import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";
import styles from "./Button.styles";
import { createContext, useContext } from "react";
import {
  ButtonContextValue,
  ButtonProps,
  LabelProps,
  IconProps,
} from "./Button.type";

const ButtonContext = createContext<ButtonContextValue | null>(null);
const useButtonContext = () => {
  const ctx = useContext(ButtonContext);
  if (!ctx)
    throw new Error("Button compound components must be inside <Button />");
  return ctx;
};

const Button = ({ children, style, disabled, onPress }: ButtonProps) => {
  return (
    <ButtonContext.Provider value={{ disabled }}>
      <Pressable
        style={[style, styles.addButton, { opacity: disabled ? 0.6 : 1 }]}
        onPress={onPress}
        disabled={disabled}
      >
        {children}
      </Pressable>
    </ButtonContext.Provider>
  );
};

const Label = ({ children, textStyle }: LabelProps) => {
  const { disabled } = useButtonContext();

  return (
    <Text
      style={[textStyle, styles.addButtonText, { opacity: disabled ? 0.6 : 1 }]}
    >
      {children}
    </Text>
  );
};

const Icon = ({ name, size, color, iconStyle }: IconProps) => {
  return (
    <Ionicons name={name as any} size={size} color={color} style={iconStyle} />
  );
};

Button.Label = Label;
Button.Icon = Icon;

export default Button;
