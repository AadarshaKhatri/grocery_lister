"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster"
      style={
    {
          "--normal-bg": "rgba(245, 245, 245, 0.1)", // assuming var(--popover) was light gray
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",

          "--success-bg": "rgba(205, 247, 221, 0.1)",  // CDF7DD with 80% opacity
          "--success-text": "#04C24D",

          "--error-bg": "rgba(255, 222, 222, 0.1)",    // FFDEDE with 80% opacity
          "--error-text": "#DE3C3C",

          "--info-bg": "rgba(30, 144, 255, 0.1)",      // 1E90FF with 80% opacity
          "--info-text": "#E0F2FE",

          "--warning-bg": "rgba(250, 204, 21, 0.1)",   // facc15 with 80% opacity
          "--warning-text": "#78350f",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
