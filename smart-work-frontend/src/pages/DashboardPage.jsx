import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Card, ListGroup, Button } from "react-bootstrap";

export default function DashboardPage() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/resources/bookmarks/me`,
          { withCredentials: true }
        );
        setBookmarks(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBookmarks();
  }, []);

  const handleRemove = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/resources/${id}/bookmark`,
        { withCredentials: true }
      );
      setBookmarks(prev => prev.filter(b => b._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container className="my-4">
      <h2>Your Bookmarks</h2>
      {bookmarks.length === 0 && <p className="text-muted">No bookmarks yet.</p>}

      {bookmarks.map((r) => (
        <Card className="mb-3" key={r._id}>
          <Card.Body className="d-flex justify-content-between align-items-start">
            <div>
              <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a>
              <div className="text-muted small">{r.contributor} · {new Date(r.createdAt).toLocaleString()}</div>
              <div className="mt-2"><small className="text-muted">{r.description}</small></div>
            </div>
            <div>
              <Button variant="outline-danger" size="sm" onClick={() => handleRemove(r._id)}>
                Remove
              </Button>
            </div>
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
}
