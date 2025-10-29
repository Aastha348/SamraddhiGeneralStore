import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to conditionally merge Tailwind CSS classes.
 * - Accepts any combination of class strings, arrays, and conditional objects.
 * - Uses `clsx` for conditional logic and `tailwind-merge` to resolve conflicting Tailwind classes.
 *
 * Example:
 * ```tsx
 * <button className={cn(
 *   "px-4 py-2 font-medium rounded-md",
 *   isActive && "bg-primary text-white",
 *   isDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-primary/80"
 * )}>
 *   Click Me
 * </button>
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(...inputs));
}
