import { useEffect, useState } from 'react'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/shared/ui/card'
import {
  fetchDepartments,
  fetchUsers,
  type DepartmentRecord,
  type UserRecord,
} from '@/lib/api'
import { formatDateOnlyString } from '@/lib/date'

// created_date / date_of_birth are DATE columns (no time component) — format the
// calendar date as-is. created_at is a real timestamp, so it needs actual
// timezone conversion to the viewer's local time.
function formatDate(value: string) {
  return formatDateOnlyString(value)
}

function formatTimestamp(value: string) {
  return new Date(value).toLocaleDateString()
}

function DepartmentsTable({ departments }: { departments: DepartmentRecord[] }) {
  if (departments.length === 0) {
    return <p className="text-sm text-muted-foreground">No departments registered yet.</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b text-muted-foreground">
            <th className="py-2 pr-4 font-medium">Name</th>
            <th className="py-2 pr-4 font-medium">Code</th>
            <th className="py-2 pr-4 font-medium">Head</th>
            <th className="py-2 pr-4 font-medium">Country</th>
            <th className="py-2 pr-4 font-medium">State</th>
            <th className="py-2 pr-4 font-medium">Employees</th>
            <th className="py-2 pr-4 font-medium">Budget</th>
            <th className="py-2 pr-4 font-medium">Status</th>
            <th className="py-2 pr-4 font-medium">Created</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((department) => (
            <tr key={department.id} className="border-b last:border-0">
              <td className="py-2 pr-4">{department.department_name}</td>
              <td className="py-2 pr-4">{department.department_code}</td>
              <td className="py-2 pr-4">{department.department_head}</td>
              <td className="py-2 pr-4">{department.country}</td>
              <td className="py-2 pr-4">{department.state}</td>
              <td className="py-2 pr-4">{department.number_of_employees}</td>
              <td className="py-2 pr-4">₹{Number(department.budget).toLocaleString()}</td>
              <td className="py-2 pr-4">{department.status}</td>
              <td className="py-2 pr-4">{formatDate(department.created_date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function UsersTable({ users }: { users: UserRecord[] }) {
  if (users.length === 0) {
    return <p className="text-sm text-muted-foreground">No users registered yet.</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b text-muted-foreground">
            <th className="py-2 pr-4 font-medium">Username</th>
            <th className="py-2 pr-4 font-medium">Date of birth</th>
            <th className="py-2 pr-4 font-medium">Addresses</th>
            <th className="py-2 pr-4 font-medium">Created</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b last:border-0">
              <td className="py-2 pr-4">{user.user_name}</td>
              <td className="py-2 pr-4">{formatDate(user.date_of_birth)}</td>
              <td className="py-2 pr-4">
                {user.addresses.map((address) => (
                  <div key={address.id}>
                    {address.state}, {address.country} ({address.pincode})
                  </div>
                ))}
              </td>
              <td className="py-2 pr-4">{formatTimestamp(user.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function RecordsPage() {
  const [departments, setDepartments] = useState<DepartmentRecord[]>([])
  const [users, setUsers] = useState<UserRecord[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchDepartments(), fetchUsers()])
      .then(([departmentRecords, userRecords]) => {
        setDepartments(departmentRecords)
        setUsers(userRecords)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load records'))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <main className="flex min-h-screen w-full flex-col items-center gap-6 bg-muted/40 p-6">
      <div className="grid w-full max-w-4xl gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Departments</CardTitle>
            <CardDescription>Departments saved in the database.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-sm text-muted-foreground">Loading...</p>
            ) : error ? (
              <p className="text-sm text-destructive">{error}</p>
            ) : (
              <DepartmentsTable departments={departments} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Users</CardTitle>
            <CardDescription>Users saved in the database.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-sm text-muted-foreground">Loading...</p>
            ) : error ? (
              <p className="text-sm text-destructive">{error}</p>
            ) : (
              <UsersTable users={users} />
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
