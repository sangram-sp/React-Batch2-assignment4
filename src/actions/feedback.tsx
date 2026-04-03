export type FeedbackState = {
  success: boolean;
  message: string;
  data?: { id: number; name: string; comment: string };
};

export async function feedback(
  prevState: FeedbackState | null,
  formData: FormData
): Promise<FeedbackState> {
  // delay for submit
  await new Promise((res) => setTimeout(res, 1000));

  const name = formData.get("name") as string;
  const comment = formData.get("comment") as string;

  if (!name || !comment) {
    return { success: false, message: "Please fill in all fields." };
  }

  return {
    success: true,
    message: "Feedback submitted successfully!",
    data: {
      id: Date.now(),
      name,
      comment,
    },
  };
}