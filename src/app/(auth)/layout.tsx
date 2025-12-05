export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-4 font-body">
      <div className="w-full max-w-sm">
        {children}
      </div>
    </div>
  );
}
