"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "./button"

interface ModeToggleProps {
  /** Icon-only trigger for tight nav bars */
  compact?: boolean
}

export function ModeToggle({ compact = false }: ModeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  function toggle() {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size={compact ? "icon" : "default"}
      className={compact ? "relative size-9" : "relative gap-2 px-3"}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggle}
    >
      <SunIcon className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <MoonIcon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      {!compact ? (
        <span className="capitalize" suppressHydrationWarning>
          {isDark ? "Dark" : "Light"}
        </span>
      ) : null}
    </Button>
  )
}
