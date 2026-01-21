export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-6 h-6 border-2 border-border border-t-black dark:border-t-white rounded-full animate-spin" />
    </div>
  );
}
