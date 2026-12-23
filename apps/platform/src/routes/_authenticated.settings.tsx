import { Separator } from "@monorepo/ui/components/separator";
import { createFileRoute } from "@tanstack/react-router";

import { Page, PageHeader } from "@/components/page";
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
    <Page width="form">
      <PageHeader title="Settings" />
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-semibold">Profile</h2>
          <p className="text-sm text-muted-foreground">Email changes take effect immediately.</p>
        </div>
        <ProfileForm name={user.name} email={user.email} />
      </section>
      <Separator />
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-semibold">Password</h2>
          <p className="text-sm text-muted-foreground">
            Use 8 to 128 characters. Changing your password signs you out of other sessions.
          </p>
        </div>
        <ChangePasswordForm />
      </section>
    </Page>
  );
}
