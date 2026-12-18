import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FieldLabelProps {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
  optionalNote?: string;
  className?: string;
}

export function FieldLabel({
  htmlFor,
  children,
  required = false,
  optionalNote,
  className,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "block text-sm font-semibold text-ink",
        className,
      )}
    >
      <span>{children}</span>
      {required && (
        <span className="ml-1 text-error-ink" aria-hidden="true">
          *
        </span>
      )}
      {optionalNote && (
        <span className="ml-1.5 text-xs font-normal text-ink-muted-ui">
          {optionalNote}
        </span>
      )}
    </label>
  );
}

export function FieldHelper({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p id={id} className={cn("mt-1.5 text-xs leading-relaxed text-ink-muted-ui", className)}>
      {children}
    </p>
  );
}

export function FieldError({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      id={id}
      role="alert"
      className={cn(
        "mt-1.5 rounded-lg bg-error-surface px-3 py-1.5 text-xs font-medium text-error-ink",
        className,
      )}
    >
      {children}
    </p>
  );
}

const INPUT_BASE_CLASSES =
  "mt-1.5 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-base md:text-sm text-ink placeholder:text-ink-muted-ui transition-colors focus:border-brand-link disabled:bg-disabled-surface disabled:text-disabled-ink disabled:cursor-not-allowed";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  errorText?: string;
  optionalNote?: string;
}

export function TextInput({
  id,
  label,
  helperText,
  errorText,
  optionalNote,
  required,
  className,
  ...rest
}: TextInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const errorId = errorText ? `${fieldId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <FieldLabel htmlFor={fieldId} required={required} optionalNote={optionalNote}>
        {label}
      </FieldLabel>
      <input
        id={fieldId}
        required={required}
        aria-invalid={errorText ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          INPUT_BASE_CLASSES,
          "min-h-[44px]",
          errorText ? "border-error-ink" : "border-field-border",
          className,
        )}
        {...rest}
      />
      {helperText && !errorText && <FieldHelper id={helperId}>{helperText}</FieldHelper>}
      {errorText && <FieldError id={errorId}>{errorText}</FieldError>}
    </div>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helperText?: string;
  errorText?: string;
  optionalNote?: string;
}

export function TextArea({
  id,
  label,
  helperText,
  errorText,
  optionalNote,
  required,
  rows = 3,
  className,
  ...rest
}: TextAreaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const errorId = errorText ? `${fieldId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <FieldLabel htmlFor={fieldId} required={required} optionalNote={optionalNote}>
        {label}
      </FieldLabel>
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={errorText ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          INPUT_BASE_CLASSES,
          errorText ? "border-error-ink" : "border-field-border",
          className,
        )}
        {...rest}
      />
      {helperText && !errorText && <FieldHelper id={helperId}>{helperText}</FieldHelper>}
      {errorText && <FieldError id={errorId}>{errorText}</FieldError>}
    </div>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: readonly SelectOption[];
  helperText?: string;
  errorText?: string;
  optionalNote?: string;
}

export function SelectInput({
  id,
  label,
  options,
  helperText,
  errorText,
  optionalNote,
  required,
  className,
  ...rest
}: SelectInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const errorId = errorText ? `${fieldId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <FieldLabel htmlFor={fieldId} required={required} optionalNote={optionalNote}>
        {label}
      </FieldLabel>
      <div className="relative mt-1.5">
        <select
          id={fieldId}
          required={required}
          aria-invalid={errorText ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            INPUT_BASE_CLASSES,
            "mt-0 min-h-[44px] appearance-none pr-10 cursor-pointer",
            errorText ? "border-error-ink" : "border-field-border",
            className,
          )}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink-secondary"
          aria-hidden="true"
        />
      </div>
      {helperText && !errorText && <FieldHelper id={helperId}>{helperText}</FieldHelper>}
      {errorText && <FieldError id={errorId}>{errorText}</FieldError>}
    </div>
  );
}

interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  helperText?: string;
}

export function CheckboxField({
  id,
  label,
  helperText,
  className,
  ...rest
}: CheckboxFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;

  return (
    <label
      htmlFor={fieldId}
      className={cn(
        "flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink transition-colors hover:border-field-border touch-manipulation",
        className,
      )}
    >
      <input
        id={fieldId}
        type="checkbox"
        aria-describedby={helperId}
        className="mt-0.5 h-5 w-5 shrink-0 rounded border border-field-border accent-[var(--color-accent-primary)] cursor-pointer"
        {...rest}
      />
      <span>
        <span className="font-medium text-ink">{label}</span>
        {helperText && (
          <span id={helperId} className="mt-0.5 block text-xs text-ink-muted-ui">
            {helperText}
          </span>
        )}
      </span>
    </label>
  );
}

interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

interface RadioGroupProps {
  name: string;
  legend: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly RadioOption[];
  errorText?: string;
  className?: string;
}

export function RadioGroup({
  name,
  legend,
  value,
  onChange,
  options,
  errorText,
  className,
}: RadioGroupProps) {
  const errorId = useId();
  return (
    <fieldset
      className={cn("space-y-2", className)}
      aria-invalid={errorText ? true : undefined}
      aria-describedby={errorText ? errorId : undefined}
    >
      <legend className="text-sm font-semibold text-ink">{legend}</legend>
      <div className="space-y-2 pt-1">
        {options.map((opt) => {
          const checked = value === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 transition-colors touch-manipulation",
                checked
                  ? "border-brand-link bg-surface-recessed"
                  : "border-field-border bg-surface hover:bg-surface-recessed/50",
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange(opt.value)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent-primary)] cursor-pointer"
              />
              <span>
                <span className="block text-sm font-semibold text-ink">{opt.label}</span>
                {opt.description && (
                  <span className="mt-0.5 block text-xs text-ink-muted-ui">
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      {errorText && <FieldError id={errorId}>{errorText}</FieldError>}
    </fieldset>
  );
}
