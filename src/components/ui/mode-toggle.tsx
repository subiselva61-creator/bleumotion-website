"use client"

import { ChevronsUpDownIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "./button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu"

interface ModeToggleProps {
  /** Icon-only trigger for tight nav bars */
  compact?: boolean
}

export function ModeToggle({ compact = false }: ModeToggleProps) {
  const { theme, setTheme } = useTheme()
  const selectedTheme = theme ?? "dark"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {compact ? (
          <Button
            variant="ghost"
            size="icon"
            className="relative size-9"
            aria-label={`Theme: ${selectedTheme}. Change theme`}
          >
            <SunIcon className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <MoonIcon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          </Button>
        ) : (
          <Button variant="ghost" className="gap-1 px-2 py-0 text-xs">
            <span className="capitalize" suppressHydrationWarning>
              {selectedTheme}
            </span>
            <span className="inline"> theme</span>
            <ChevronsUpDownIcon className="size-3" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
