import { createFileRoute } from "@tanstack/react-router";
import { TaskForm } from "@/modules/tasks/components/task-form";

export const Route = createFileRoute("/_authenticated/tasks/new")({
  beforeLoad: () => ({ breadcrumb: "New task" }),
  component: NewTaskPage,
});

function NewTaskPage() {
  return (
    <div className="flex min-w-0 flex-1 justify-center p-4 sm:p-6">
      <TaskForm />
    </div>
  );
}
