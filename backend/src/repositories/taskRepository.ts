import prisma from "../prismaClient";

export type TaskStatus = "todo" | "in_progress" | "done";

export interface TaskInput {
  title: string;
  description?: string | null;
  status?: TaskStatus;
}

export const getAllTasks = async () => {
  return prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const createTask = async (data: TaskInput) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description ?? null,
      status: data.status ?? "todo",
    },
  });
};

export const updateTask = async (id: number, data: TaskInput) => {
  const updateData: Record<string, unknown> = {
    title: data.title,
  };

  if (data.description !== undefined) {
    updateData.description = data.description;
  }
  if (data.status !== undefined) {
    updateData.status = data.status;
  }

  return prisma.task.update({
    where: { id },
    data: updateData,
  });
};

export const deleteTask = async (id: number) => {
  await prisma.task.delete({
    where: { id },
  });
};

