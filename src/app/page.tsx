/**
 * Home page for CustomerAI application.
 * 
 * This is the main entry point that renders the customer management interface.
 * It displays the application header with title and description, and includes
 * the CustomerManager component which provides full CRUD functionality for
 * managing customer records (create, read, update, delete).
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
