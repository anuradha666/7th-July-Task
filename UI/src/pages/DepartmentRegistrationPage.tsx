import { DepartmentForm } from '@/components/department-form/DepartmentForm'

export function DepartmentRegistrationPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-muted/40 p-6">
      <DepartmentForm />
    </main>
  )
}
