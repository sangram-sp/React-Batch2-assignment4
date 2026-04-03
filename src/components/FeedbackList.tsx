interface FeedbackItem {
  id: number;
  name: string;
  comment: string;
}

interface Props {
  feedbacks: FeedbackItem[];
}

export default function FeedbackList({ feedbacks }: Props) {
  return (
    <div className="feedback-list-container">
      <h3>Recent Feedback</h3>
      {feedbacks.length === 0 ? (
        <p className="empty-state">No feedback yet. Be the first!</p>
      ) : (
        <ul>
          {feedbacks.map((f) => (
            <li key={f.id} className="feedback-item">
              <span className="user-name">{f.name}</span>
              <p className="user-comment">{f.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}