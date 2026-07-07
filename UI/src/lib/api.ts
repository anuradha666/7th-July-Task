import type { DepartmentFormValues } from '@/lib/validations/department-form.schema'
import type { UserFormValues } from '@/lib/validations/user-form.schema'
import { toDateOnlyString } from '@/lib/date'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'

export interface CountryDto {
  iso2: string
  name: string
}

export interface StateDto {
  name: string
  state_code: string | null
}

export interface DepartmentRecord {
  id: number
  department_name: string
  department_code: string
  department_head: string
  address: string
  country: string
  state: string
  pincode: string
  created_date: string
  description: string
  number_of_employees: number
  budget: string
  status: string
  created_at: string
}

export interface UserAddressRecord {
  id: number
  address: string
  country: string
  state: string
  pincode: string
}

export interface UserRecord {
  id: number
  user_name: string
  date_of_birth: string
  created_at: string
  addresses: UserAddressRecord[]
}

async function parseErrorMessage(res: Response, fallback: string): Promise<string> {
  const body = await res.json().catch(() => null)
  return body?.error ?? fallback
}

export async function fetchCountries(): Promise<CountryDto[]> {
  const res = await fetch(`${API_BASE_URL}/countries`)
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to load countries'))
  }
  return res.json()
}

export async function fetchStates(country: string): Promise<StateDto[]> {
  const res = await fetch(`${API_BASE_URL}/states?country=${encodeURIComponent(country)}`)
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to load states'))
  }
  return res.json()
}

export async function fetchDepartmentStatuses(): Promise<string[]> {
  const res = await fetch(`${API_BASE_URL}/department-statuses`)
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to load department statuses'))
  }
  return res.json()
}

export async function createDepartment(payload: DepartmentFormValues) {
  const body = {
    ...payload,
    createdDate: toDateOnlyString(payload.createdDate),
  }
  const res = await fetch(`${API_BASE_URL}/departments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to register department'))
  }
  return res.json()
}

export async function fetchDepartments(): Promise<DepartmentRecord[]> {
  const res = await fetch(`${API_BASE_URL}/departments`)
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to load departments'))
  }
  return res.json()
}

export async function fetchUsers(): Promise<UserRecord[]> {
  const res = await fetch(`${API_BASE_URL}/users`)
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to load users'))
  }
  return res.json()
}

export async function createUser(payload: UserFormValues) {
  const body = {
    ...payload,
    dateOfBirth: toDateOnlyString(payload.dateOfBirth),
  }
  const res = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to register user'))
  }
  return res.json()
}
