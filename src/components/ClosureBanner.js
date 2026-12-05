// Justnote closes on 31 December 2027. Shown above the top bar on every page.
export function ClosureBanner() {
  return (
    <div className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-center text-sm text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
      Justnote closes on 31 December 2027.{' '}
      <a className="rounded-sm font-medium text-gray-800 underline hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 dark:text-gray-100 dark:hover:text-white dark:focus-visible:ring-gray-500" href="https://medium.com/@stxapps/brace-to-and-justnote-close-at-the-end-of-2027-7a09d05a6b93" target="_blank" rel="noreferrer">Read why</a>
      {' · '}
      <a className="rounded-sm font-medium text-gray-800 underline hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 dark:text-gray-100 dark:hover:text-white dark:focus-visible:ring-gray-500" href="https://stxapps.com/tools/justnote-export" target="_blank" rel="noreferrer">Move your notes out</a>
    </div>
  );
}
