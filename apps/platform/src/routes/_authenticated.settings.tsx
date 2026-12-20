import { Separator } from "@monorepo/ui/components/separator";
import { createFileRoute } from "@tanstack/react-router";

import { ChangePasswordForm } from "@/modules/settings/components/change-password-form";
import { ProfileForm } from "@/modules/settings/components/profile-form";

export const Route = createFileRoute("/_authenticated/settings")({
  beforeLoad: () => ({ breadcrumb: "Settings" }),
  component: SettingsPage,
});

function SettingsPage() {
  const { session } = Route.useRouteContext();
  const { user } = session;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-8 p-4 sm:p-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-medium">Profile</h2>
            <p className="text-sm text-muted-foreground">Email changes take effect immediately.</p>
          </div>
          <ProfileForm name={user.name} email={user.email} />
        </section>
        <Separator />
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-medium">Password</h2>
            <p className="text-sm text-muted-foreground">
              Use 8 to 128 characters. Changing your password signs you out of other sessions.
            </p>
          </div>
          <ChangePasswordForm />
        </section>
      </div>
    </div>
  );
}
