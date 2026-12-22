import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { QueryClient } from "@tanstack/react-query";
import { toast } from "@monorepo/ui/components/toast";
import { updateTask } from "../api";
import type { listTasks } from "../api";
import { taskKeys } from "../queries";
import type { Task, TaskStatus } from "../types";

function writeStatus(queryClient: QueryClient, id: string, status: TaskStatus) {
  queryClient.setQueriesData<Awaited<ReturnType<typeof listTasks>>>(
    { queryKey: taskKeys.lists },
    (list) =>
      list && {
        ...list,
        items: list.items.map((item) => (item.id === id ? { ...item, status } : item)),
      },
  );
}

export function useSetTaskStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    scope: { id: "task-status" },
    mutationFn: ({ task, status }: { task: Task; status: TaskStatus }) =>
      updateTask(task.id, { status }),
    onMutate: async ({ task, status }) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.lists });
      writeStatus(queryClient, task.id, status);
    },
    onSuccess: async (saved) => {
      queryClient.setQueryData(taskKeys.detail(saved.id), saved);
      await queryClient.invalidateQueries({ queryKey: taskKeys.lists, refetchType: "none" });
      await queryClient.invalidateQueries({ queryKey: taskKeys.counts });
    },
    onError: async (error, { task }) => {
      writeStatus(queryClient, task.id, task.status);
      toast.error(error.message);
      await queryClient.invalidateQueries({ queryKey: taskKeys.lists });
    },
  });
}
