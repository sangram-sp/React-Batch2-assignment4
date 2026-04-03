import { useActionState, useEffect, useRef } from "react";
import { feedback } from "../actions/feedback";

interface FeedbackItem {
  id: number;
  name: string;
  comment: string;
}

interface Props {
  onAddFeedback: (feedback: FeedbackItem) => void;
}

export default function FeedbackForm({ onAddFeedback }: Props) {
  const [state, formAction, isPending] = useActionState(feedback, {
    success: false,
    message: ""
  });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success && state.data) {
      onAddFeedback(state.data as FeedbackItem);
      formRef.current?.reset();
    }
  }, [state, onAddFeedback]);

  return (
    <form ref={formRef} action={formAction} className="feedback-form">
      <h3>Submit Feedback</h3>
      
      <div className="input-group">
        <input name="name" placeholder="Your Name" required disabled={isPending} />
      </div>
      
      <div className="input-group">
        <textarea name="comment" placeholder="Your Message" required disabled={isPending} />
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Submit Feedback"}
      </button>

      {state?.message && (
        <div className={`status-msg ${state.success ? 'success' : 'error'}`}>
          {state.message}
        </div>
      )}
    </form>
  );
}