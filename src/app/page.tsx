export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-md w-full p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          OpenAPI Test App
        </h1>

        <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
          A simple test application for OpenAPI documentation testing based on
          simple types.
        </p>

        <div className="space-y-4">
          <a
            href="/api/openapi"
            className="block w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            View OpenAPI Documentation
          </a>

          <a
            href="/api/hello"
            className="block w-full py-3 px-6 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Test Hello API
          </a>
        </div>

        <div className="mt-8 text-sm text-gray-500 dark:text-gray-400">
          <p>Click the links above to test the API endpoints</p>
        </div>
      </div>
    </div>
  );
}
