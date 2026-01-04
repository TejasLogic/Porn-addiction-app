export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-600 to-cyan-700">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-white text-lg">Loading...</p>
      </div>
    </div>
  )
}
