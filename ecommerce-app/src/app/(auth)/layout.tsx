import StaticAuth from "@/components/common/staticAuth";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto grid min-h-[70vh] items-center gap-8 px-4 py-8 lg:grid-cols-2">
      <div className="hidden lg:block">
        <StaticAuth />
      </div>
      <div className="mx-auto w-full max-w-md">{children}</div>
    </div>
  );
}
