import React, { useState, useRef, useEffect } from "react";
import {
  TextInput,
  TextInputProps,
  NativeSyntheticEvent,
  TextInputChangeEventData,
} from "react-native";

interface SimpleNumberFormatProps {
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (e: NativeSyntheticEvent<TextInputChangeEventData>) => void;
  onChangeText?: (text: string) => void;
  onValueChange?: (values: {
    formattedValue: string;
    value: string;
    floatValue?: number;
  }) => void;
  format?: (value: string) => string;
  removeFormatting?: (value: string) => string;
  placeholder?: string;
  style?: TextInputProps["style"];
}

function defaultFormat(value: string): string {
  // Ví dụ: thêm dấu phẩy ngăn cách hàng nghìn
  return value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function defaultRemoveFormatting(value: string): string {
  return value.replace(/[^0-9]/g, "");
}

export default function SimpleNumberFormat({
  value: propValue,
  defaultValue,
  format = defaultFormat,
  removeFormatting = defaultRemoveFormatting,
  onChange,
  onChangeText,
  onValueChange,
  placeholder,
  style,
  ...otherProps
}: SimpleNumberFormatProps &
  Omit<TextInputProps, "value" | "onChange" | "onChangeText">) {
  const inputRef = useRef<TextInput>(null);
  const [internalValue, setInternalValue] = useState<string>(() => {
    const initial = propValue ?? defaultValue ?? "";
    const numStr =
      typeof initial === "number" ? initial.toString() : String(initial);
    return format(removeFormatting(numStr));
  });

  // Sync với prop value nếu là controlled component
  useEffect(() => {
    if (propValue !== undefined) {
      const numStr =
        typeof propValue === "number"
          ? propValue.toString()
          : String(propValue);
      const formatted = format(removeFormatting(numStr));
      setInternalValue(formatted);
    }
  }, [propValue, format, removeFormatting]);

  const handleChange = (e: NativeSyntheticEvent<TextInputChangeEventData>) => {
    const inputValue = e.nativeEvent.text;
    const numAsString = removeFormatting(inputValue);
    const formattedValue = format(numAsString);

    // Lưu vị trí selection trước khi thay đổi
    const selection = e.nativeEvent.selection || {
      start: inputValue.length,
      end: inputValue.length,
    };
    const caretPos = selection.start;
    const beforeCaret = inputValue.substring(0, caretPos);
    const numBeforeCaret = removeFormatting(beforeCaret);

    // Tính toán vị trí caret mới
    const formattedBeforeCaret = format(numBeforeCaret);
    const newCaretPos = formattedBeforeCaret.length;

    setInternalValue(formattedValue);

    // Cập nhật selection position sau khi render
    // Trong React Native, chúng ta cần dùng setNativeProps hoặc controlled selection
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.setNativeProps({
          selection: { start: newCaretPos, end: newCaretPos },
        });
      }
    }, 0);

    // Gọi callback onValueChange
    if (onValueChange) {
      const floatValue = numAsString ? parseFloat(numAsString) : undefined;
      onValueChange({
        formattedValue,
        value: numAsString,
        floatValue: isNaN(floatValue as number) ? undefined : floatValue,
      });
    }

    // Gọi callback onChange
    if (onChange) {
      const syntheticEvent = {
        ...e,
        nativeEvent: {
          ...e.nativeEvent,
          text: formattedValue,
        },
      } as NativeSyntheticEvent<TextInputChangeEventData>;
      onChange(syntheticEvent);
    }

    // Gọi callback onChangeText (React Native style)
    if (onChangeText) {
      onChangeText(formattedValue);
    }
  };

  return (
    <TextInput
      {...otherProps}
      ref={inputRef}
      value={internalValue}
      onChange={handleChange}
      onChangeText={undefined} // Override để dùng onChange của chúng ta
      placeholder={placeholder}
      style={style}
      keyboardType="numeric" // Hiển thị bàn phím số trên mobile
    />
  );
}
