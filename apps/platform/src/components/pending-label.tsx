import { Spinner } from "@monorepo/ui/components/spinner";

export function PendingLabel({ pending, children }: { pending: boolean; children: string }) {
  return (
    <span className="inline-grid place-items-center">
      <span
        className="col-start-1 row-start-1 data-[pending=true]:opacity-0"
        data-pending={pending}
      >
        {children}
      </span>
      {pending && <Spinner aria-hidden="true" className="col-start-1 row-start-1" />}
    </span>
  );
}
