import { Trash2 } from 'lucide-react'
import type { Control } from 'react-hook-form'

import { Button } from '@/components/shared/ui/button'
import { TextareaField } from '@/components/shared/form-fields/TextareaField'
import { AddressDetailsFields } from '@/components/shared/form-fields/AddressDetailsFields'
import type { UserFormValues } from '@/lib/validations/user-form.schema'

interface AddressFieldsProps {
  control: Control<UserFormValues>
  index: number
  canRemove: boolean
  onRemove: () => void
}

export function AddressFields({
  control,
  index,
  canRemove,
  onRemove,
}: AddressFieldsProps) {
  return (
    <div className="grid gap-4 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-muted-foreground">
          Address {index + 1}
        </h4>
        {canRemove && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-7 text-muted-foreground hover:text-destructive"
            onClick={onRemove}
            aria-label={`Remove address ${index + 1}`}
          >
            <Trash2 className="size-4" />
          </Button>
        )}
      </div>

      <TextareaField
        control={control}
        name={`addresses.${index}.address`}
        label="Address"
        placeholder="House no., street, locality"
      />

      <AddressDetailsFields
        control={control}
        countryName={`addresses.${index}.country`}
        stateName={`addresses.${index}.state`}
        pincodeName={`addresses.${index}.pincode`}
      />
    </div>
  )
}
