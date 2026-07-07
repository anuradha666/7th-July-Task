import { UserForm } from '@/components/user-form/UserForm'

export function UserRegistrationPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-muted/40 p-6">
      <UserForm />
    </main>
  )
}
