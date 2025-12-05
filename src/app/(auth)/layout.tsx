import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-4 font-body">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Image
            src="https://estoresedu.com/estores_logo-transformed.png"
            alt="eStores WorkHub Logo"
            width={200}
            height={53}
            priority
            unoptimized
          />
        </div>
        {children}
      </div>
    </div>
  );
}
