import { Link } from "@tanstack/react-router";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PRIVACY_POLICY_PATH } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  error?: string;
  className?: string;
};

export function PersonalDataConsent({ id, checked, onCheckedChange, error, className }: Props) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-start gap-3">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(value) => onCheckedChange(value === true)}
          aria-invalid={!!error}
          className="pointer-events-auto mt-0.5"
        />
        <Label
          htmlFor={id}
          className="pointer-events-auto cursor-pointer text-xs leading-snug font-normal text-muted-foreground"
        >
          Я даю согласие на{" "}
          <Link
            to={PRIVACY_POLICY_PATH}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-gold underline decoration-gold/60 underline-offset-2 transition-colors hover:decoration-gold"
          >
            обработку персональных данных
          </Link>
        </Label>
      </div>
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
