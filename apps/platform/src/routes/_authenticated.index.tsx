import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/")({
  beforeLoad: () => ({ breadcrumb: "Dashboard" }),
  component: Dashboard,
});

function Dashboard() {
  const { session } = Route.useRouteContext();

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-6">
      <div className="wrap-anywhere">
        <h1 className="text-2xl font-semibold">Welcome, {session.user.name}</h1>
        <p className="text-muted-foreground">You are signed in as {session.user.email}.</p>
      </div>
    </div>
  );
}
