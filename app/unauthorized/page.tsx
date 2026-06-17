export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <div className="max-w-xl rounded-lg border bg-white p-8 text-center shadow-sm">
        <h1 className="mb-4 text-2xl font-semibold">Access denied</h1>
        <p className="text-sm text-gray-600">You do not have permission to view this page.</p>
      </div>
    </main>
  )
}
