export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

        {/* Loading Text */}
        <h2 className="mt-6 text-2xl font-semibold text-gray-700">
          Loading...
        </h2>

        <p className="mt-2 text-gray-500">
          Please wait while the page loads.
        </p>
      </div>
    </div>
  );
}