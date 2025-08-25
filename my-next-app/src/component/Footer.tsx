"use client";
import { Text, useMantineColorScheme } from "@mantine/core";

const Footer = () => {
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  return <Text style={{ color: isDark ? "#ffffff" : "#1a1b1e" }}>Footer</Text>;
};

export default Footer;
