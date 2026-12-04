import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <span className="text-2xl font-bold">Borderless</span>
        </Link>
        {children}
        <p className="mt-8 text-center text-sm text-gray-500">
          © 2024 Borderless. Commerce sin fronteras.
        </p>
      </div>
    </div>
  );
}
