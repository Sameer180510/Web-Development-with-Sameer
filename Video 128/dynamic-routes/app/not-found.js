import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      <h2 className="text-4xl font-semibold text-red-600 mb-4">Not Found</h2>
      <p className="text-lg text-gray-600 mb-6">Could not find the requested resource</p>
      <Link href="/" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300">
        Return Home
      </Link>
    </div>
  )
}
