import { ToggleGroup, ToggleGroupItem } from "@monorepo/ui/components/toggle-group";
import { setTheme, themeSchema, useTheme } from "@/theme";

export function ThemeToggle() {
  const theme = useTheme();

  return (
    <ToggleGroup
      aria-label="Theme"
      variant="segmented"
      spacing={0.5}
      deselectable={false}
      value={[theme]}
      onValueChange={([value]) => setTheme(themeSchema.parse(value))}
    >
      <ToggleGroupItem value="light">Light</ToggleGroupItem>
      <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
      <ToggleGroupItem value="system">System</ToggleGroupItem>
    </ToggleGroup>
  );
}
