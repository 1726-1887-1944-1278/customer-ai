/**
 * Home page for the CustomerAI application.
 * 
 * This is the main entry point and root route ("/") of the Next.js app.
 * It renders the primary customer management interface, which allows users to:
 * - View a list of all customers
 * - Create new customer records
 * - Edit existing customer information
 * - Delete customer records
 * 
 * The page displays a header with the application title and description,
 * followed by the CustomerManager component that handles all CRUD operations
 * for customer data via the /api/customers API endpoints.
 */
import CustomerManager from "@/components/CustomerManager";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">CustomerAI</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your customers — create, edit, and remove records.
        </p>
      </header>
      <CustomerManager />
    </main>
  );
}
