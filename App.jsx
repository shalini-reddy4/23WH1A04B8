import { useEffect, useState } from "react";

function Pbox() {
  const [noti, setNoti] = useState([]);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    async function getNoti() {
      try {
        const response = await fetch(
          "http://4.224.186.213/evaluation-service/notifications",
          {
            method: "GET",
            headers: {
              Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM3doMWEwNGI4QGJ2cml0eWhkZXJhYmFkLmVkdS5pbiIsImV4cCI6MTc4MjM3NjU0OSwiaWF0IjoxNzgyMzc1NjQ5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZWQ3MTA0ODAtNTJjNy00NDM5LWE3NmMtYzgzNGU2NzUyMjY4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGhpcnVwYXRpIHNoYWxpbmkiLCJzdWIiOiJhYTA3YTkxZC1jMzRlLTRiMjktYWEzNi02NTgyMGE2NDUxZGIifSwiZW1haWwiOiIyM3doMWEwNGI4QGJ2cml0eWhkZXJhYmFkLmVkdS5pbiIsIm5hbWUiOiJ0aGlydXBhdGkgc2hhbGluaSIsInJvbGxObyI6IjIzd2gxYTA0YjgiLCJhY2Nlc3NDb2RlIjoiYWhYanZwIiwiY2xpZW50SUQiOiJhYTA3YTkxZC1jMzRlLTRiMjktYWEzNi02NTgyMGE2NDUxZGIiLCJjbGllbnRTZWNyZXQiOiJVZ21lYldtZ2hGcG5XSkJ6In0.keLKldSdJ1CPeY2OsUqch2g6tbUbMs30ucTbWPouXZo",
              "Content-Type": "application/json"
            }
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        const weights = {
          Placement: 100,
          Interview: 90,
          Exam: 80,
          News: 40
        };

        const unreadNoti = data.notifications.filter(
          n => !n.read
        );

        const topNoti = unreadNoti
          .map(notification => ({
            ...notification,
            priority: weights[notification.type] || 10
          }))
          .sort((a, b) => b.priority - a.priority)
          .slice(0, 5);

        setNoti(topNoti);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
        setLoad(false);
      }
    }

    getNoti();
  }, []);


  return (
    <div>
      <h2>Priority Box</h2>

      if(noti.length === 0){
        <p>No unread notifications</p>
      } else{
        noti.map(notif => (
          <div key={notif.id}>
            <h4>{notif.type}</h4>
            <p>{notif.message}</p>
            <small>
              Priority Score: {notif.priority}
            </small>
          </div>
        ))
      }
    </div>
  );
}

export default Pbox;