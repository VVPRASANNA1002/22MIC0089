import { useState } from "react";
import { Log } from "./logger";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState("");

  const addNotification = () => {
    if (message.trim() === "") return;

    const newNotification = {
      id: Date.now(),
      text: message,
      read: false,
    };

    Log(
      "frontend",
      "info",
      "component",
      "Notification added successfully"
    );

    setNotifications([newNotification, ...notifications]);
    setMessage("");
  };

  const markAsRead = (id) => {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item
    );

    Log(
      "frontend",
      "info",
      "component",
      "Notification marked as read"
    );

    setNotifications(updated);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Notification System</h1>

      <input
        type="text"
        placeholder="Enter notification"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginRight: "10px",
        }}
      />

      <button onClick={addNotification}>Add</button>

      <div style={{ marginTop: "30px" }}>
        {notifications.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <p>{item.text}</p>

            <p>Status: {item.read ? "Read" : "Unread"}</p>

            {!item.read && (
              <button onClick={() => markAsRead(item.id)}>
                Mark as Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;