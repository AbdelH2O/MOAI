import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage, type Language } from "@/hooks/use-language";

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
      <SelectTrigger className="w-[120px]" data-testid="language-selector">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en" data-testid="language-en">English</SelectItem>
        <SelectItem value="ar" data-testid="language-ar">العربية</SelectItem>
        <SelectItem value="fr" data-testid="language-fr">Français</SelectItem>
      </SelectContent>
    </Select>
  );
}
