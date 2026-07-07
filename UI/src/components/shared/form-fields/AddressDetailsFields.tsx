import { useEffect, useRef, useState } from 'react'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { useFormContext, useWatch } from 'react-hook-form'

import { TextField } from '@/components/shared/form-fields/TextField'
import { ComboboxField } from '@/components/shared/form-fields/ComboboxField'
import type { SelectFieldOption } from '@/components/shared/form-fields/SelectField'
import { fetchCountries, fetchStates } from '@/lib/api'

interface AddressDetailsFieldsProps<
  TFieldValues extends FieldValues,
  TCountryName extends FieldPath<TFieldValues>,
  TStateName extends FieldPath<TFieldValues>,
  TPincodeName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>
  countryName: TCountryName
  stateName: TStateName
  pincodeName: TPincodeName
}

export function AddressDetailsFields<
  TFieldValues extends FieldValues,
  TCountryName extends FieldPath<TFieldValues>,
  TStateName extends FieldPath<TFieldValues>,
  TPincodeName extends FieldPath<TFieldValues>,
>({
  control,
  countryName,
  stateName,
  pincodeName,
}: AddressDetailsFieldsProps<
  TFieldValues,
  TCountryName,
  TStateName,
  TPincodeName
>) {
  const { setValue } = useFormContext<TFieldValues>()
  const selectedCountry = useWatch({ control, name: countryName }) as unknown as string
  const previousCountryRef = useRef(selectedCountry)

  const [countryOptions, setCountryOptions] = useState<SelectFieldOption[]>([])
  const [stateOptions, setStateOptions] = useState<SelectFieldOption[]>([])
  const [statesLoading, setStatesLoading] = useState(false)

  useEffect(() => {
    fetchCountries()
      .then((countries) =>
        setCountryOptions(
          countries.map((country) => ({ value: country.name, label: country.name })),
        ),
      )
      .catch(() => setCountryOptions([]))
  }, [])

  useEffect(() => {
    if (!selectedCountry) {
      setStateOptions([])
      return
    }

    if (previousCountryRef.current !== selectedCountry) {
      setValue(stateName, '' as never, { shouldValidate: false })
    }
    previousCountryRef.current = selectedCountry

    let cancelled = false
    setStatesLoading(true)

    fetchStates(selectedCountry)
      .then((states) => {
        if (cancelled) return
        setStateOptions(states.map((state) => ({ value: state.name, label: state.name })))
      })
      .catch(() => {
        if (!cancelled) setStateOptions([])
      })
      .finally(() => {
        if (!cancelled) setStatesLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [selectedCountry, setValue, stateName])

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <ComboboxField
          control={control}
          name={countryName}
          label="Country"
          placeholder="Select country"
          searchPlaceholder="Search country..."
          emptyText="No country found."
          options={countryOptions}
        />

        <ComboboxField
          control={control}
          name={stateName}
          label="State"
          placeholder={
            !selectedCountry
              ? 'Select country first'
              : statesLoading
                ? 'Loading states...'
                : 'Select state'
          }
          searchPlaceholder="Search state..."
          emptyText={statesLoading ? 'Loading...' : 'No state found.'}
          options={stateOptions}
        />
      </div>

      <TextField
        control={control}
        name={pincodeName}
        label="Postal Code"
        placeholder="e.g. 400001 or 10001"
        autoComplete="postal-code"
      />
    </>
  )
}
