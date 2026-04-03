import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

export interface FeedbackItem {
  id: number;
  name: string;
  comment: string;
}

function App() {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);

  const handleAddFeedback = (newFeedback: FeedbackItem) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  return (
    <div className="app-container">
      <h1>Feedback System</h1>
      <FeedbackForm onAddFeedback={handleAddFeedback} />
      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}

export default App;