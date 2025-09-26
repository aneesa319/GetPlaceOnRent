// src/components/FeedbackForm.tsx (REPLACEMENT)
import { useState, FormEvent } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!feedback) {
        alert("Please enter your feedback message.");
        return;
    }
    // frontend-only: show input in console and set submitted state
    console.log("Feedback Submitted:", { name, feedback });
    setName(""); setFeedback("");
    setSubmitted(true);
    // Optional: Reset submitted state after a few seconds
    setTimeout(() => setSubmitted(false), 5000); 
  }

  return (
    <div className="container">
      <div className="feedback-box">
        <h2>Share Your Feedback 💬</h2>
        
        {submitted ? (
            <div style={{ padding: '30px', textAlign: 'center', color: 'var(--hero-purple)', fontWeight: '600', fontSize: '1.2rem' }}>
                Thank you for your feedback! This data would be processed by the server.
            </div>
        ) : (
            <form onSubmit={handleSubmit} className="feedback-form">
                <div className="form-group">
                    <label htmlFor="name">Your Name (optional)</label>
                    <input 
                        id="name"
                        type="text" 
                        value={name} 
                        onChange={(e)=>setName(e.target.value)} 
                        placeholder="Enter your name" 
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="feedback">Your Feedback</label>
                    <textarea 
                        id="feedback"
                        value={feedback} 
                        onChange={(e)=>setFeedback(e.target.value)} 
                        placeholder="Write your feedback..." 
                        required 
                    />
                </div>
                
                <div className="controls">
                    {/* The back button is removed since the Navbar is the primary navigation */}
                    <button type="submit">Submit Feedback</button>
                </div>
            </form>
        )}
      </div>
    </div>
  );
}