import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Button, Modal, Form, ListGroup } from "react-bootstrap";
import axios from "axios";

export default function ClassPage() {
  const { id } = useParams();
  const [classData, setClassData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: "", description: "", type: "link", url: "", contributor: "", conceptId: "" });

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/classes/${id}`).then(res => {
      setClassData(res.data);
    });
  }, [id]);

  const handleAddResource = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/classes/add-resource`,
        formData,
        { withCredentials: true }
      );
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  const handleBookmark = async (resId) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/resources/${resId}/bookmark`,
        {},
        { withCredentials: true }
      );
      alert("Bookmarked");
    } catch (err) {
      alert(err.response?.data?.message || "Bookmark failed");
    }
  };

  return (
    <Container className="my-4">
      {classData && (
        <>
          <h2>{classData.name}</h2>
          <p>{classData.description}</p>

          {classData.subjects.map((subject) => (
            <Card key={subject._id} className="mb-4">
              <Card.Header>{subject.name}</Card.Header>
              <Card.Body>
                {subject.chapters.map((chapter) => (
                  <div key={chapter._id} className="mb-3">
                    <h5>{chapter.name}</h5>
                    {chapter.concepts.map((concept) => (
                      <Card key={concept._id} className="mb-2">
                        <Card.Body>
                          <Card.Title>{concept.name}</Card.Title>
                          <ListGroup>
                            {concept.resources.map((res) => (
                              <ListGroup.Item key={res._id} className="d-flex justify-content-between align-items-start">
                                <div>
                                  <a href={res.url} target="_blank" rel="noreferrer">{res.title}</a>
                                  <div className="text-muted small">{res.contributor}</div>
                                </div>
                                <div className="ms-3">
                                  <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => handleBookmark(res._id)}
                                  >
                                    Save
                                  </button>
                                </div>
                              </ListGroup.Item>
                            ))}
                          </ListGroup>
                          <Button
                            variant="primary"
                            size="sm"
                            className="mt-2"
                            onClick={() => {
                              setFormData({ ...formData, conceptId: concept._id });
                              setShowModal(true);
                            }}
                          >
                            Add Resource
                          </Button>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                ))}
              </Card.Body>
            </Card>
          ))}

          {/* Add Resource Modal */}
          <Modal show={showModal} onHide={() => setShowModal(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Add Resource</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form onSubmit={handleAddResource}>
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Type</Form.Label>
                  <Form.Select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="link">Link</option>
                    <option value="youtube">YouTube</option>
                    <option value="pdf">PDF</option>
                    <option value="gpt">GPT</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>URL</Form.Label>
                  <Form.Control
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Contributor</Form.Label>
                  <Form.Control
                    value={formData.contributor}
                    onChange={(e) => setFormData({ ...formData, contributor: e.target.value })}
                  />
                </Form.Group>
                <Button variant="success" type="submit">Save</Button>
              </Form>
            </Modal.Body>
          </Modal>
        </>
      )}
    </Container>
  );
}