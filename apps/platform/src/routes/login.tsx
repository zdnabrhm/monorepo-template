import { createFileRoute, redirect } from "@tanstack/react-router";

import { ProductMark } from "@/components/product-mark";
import { LoginForm } from "@/modules/auth/components/login-form";
import { authClient } from "@/modules/auth/auth-client";

export const Route = createFileRoute("/login")({
  beforeLoad: async () => {
    const { data: session } = await authClient.getSession();

    if (session) {
      throw redirect({ to: "/" });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  return (
    <main className="flex min-h-svh justify-center px-6 py-16 sm:items-center">
      <div className="flex w-full max-w-sm flex-col gap-5 sm:max-w-80">
        <ProductMark className="-ml-0.5 size-8" />
        <LoginForm />
      </div>
    </main>
  );
}
