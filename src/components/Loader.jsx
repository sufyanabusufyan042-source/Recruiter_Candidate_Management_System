// src/components/Loader.jsx
// Simple loading spinner — data fetch hone tak dikhaya jata hai.
// Usage: <Loader message="Loading candidates..." />

import "./Loader.css";

export default function Loader({ message = "Loading..." }) {
  return (
    <div className="loader">
      <div className="loader__spinner" />
      <p className="loader__message">{message}</p>
    </div>
  );
}
