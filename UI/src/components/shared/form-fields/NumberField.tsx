import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/shared/ui/form'
import { Input } from '@/components/shared/ui/input'

interface NumberFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>
  name: TName
  label: string
  placeholder?: string
  min?: number
  max?: number
  step?: number
  prefix?: string
}

export function NumberField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  placeholder,
  min,
  max,
  step,
  prefix,
}: NumberFieldProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { onChange, value, ...field } }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <div className="relative">
            {prefix && (
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                {prefix}
              </span>
            )}
            <FormControl>
              <Input
                type="number"
                inputMode="numeric"
                placeholder={placeholder}
                min={min}
                max={max}
                step={step}
                className={prefix ? 'pl-7' : undefined}
                value={value ?? ''}
                onChange={(event) => {
                  const raw = event.target.value
                  onChange(raw === '' ? undefined : Number(raw))
                }}
                {...field}
              />
            </FormControl>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
