export default function Loading() {
  return <div className="fixed bottom-20 left-4 rounded-md bg-white/90 px-4 py-2 shadow-md">
    <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-900 border-t-transparent" />
  <p className="text-sm font-medium text-blue-900">
    Laddar böcker...
  </p>
</div>
}