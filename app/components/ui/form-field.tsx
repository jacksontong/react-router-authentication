import { cn } from "@/lib/utils";
import { Input } from "./input";

interface FormFieldProps {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function FormField({
  label,
  id,
  error,
  required,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="text-sm leading-none font-medium">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-destructive text-sm">{error}</p>}
    </div>
  );
}

interface FormInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  id: string;
  error?: string;
}

export function FormInput({ label, id, error, required, ...props }: FormInputProps) {
  return (
    <FormField label={label} id={id} error={error} required={required}>
      <Input id={id} aria-invalid={error ? "true" : "false"} {...props} />
    </FormField>
  );
}
