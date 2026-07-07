import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/shared/ui/card'

const links = [
  {
    href: '/user/create/',
    title: 'User Registration',
    description: 'Create a new user account.',
  },
  {
    href: '/department/create/',
    title: 'Department Registration',
    description: 'Register a new department.',
  },
  {
    href: '/records/',
    title: 'View Records',
    description: 'See registered users and departments.',
  },
]

export function HomePage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-muted/40 p-6">
      <div className="grid w-full max-w-lg gap-4">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            <Card className="transition-colors hover:bg-accent">
              <CardHeader>
                <CardTitle>{link.title}</CardTitle>
                <CardDescription>{link.description}</CardDescription>
              </CardHeader>
            </Card>
          </a>
        ))}
      </div>
    </main>
  )
}
