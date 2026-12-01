"use client";

import { Navbar } from "../components/navbar";
import { ThemeProvider } from "../components/ThemeProvider";
import type { ComponentProps } from "react";

export function NavbarWithTheme(props: ComponentProps<typeof Navbar>) {
  return (
    <ThemeProvider>
      <Navbar {...props} />
    </ThemeProvider>
  );
}