import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Form,
  Button,
  Image,
} from "react-bootstrap";

const EditProfile = () => {
  const [profileName, setProfileName] = useState("Strive Student");
  const [language, setLanguage] = useState("English");
  const [autoplayNext, setAutoplayNext] = useState(false);
  const [autoplayPreviews, setAutoplayPreviews] = useState(false);

  return (
    <div className="bg_black min-vh-100">
      <Container className="pt-3">
        <h1 className="mb-4 text-light display-3">Edit Profile</h1>

        <Row className="justify-content-center border-top border-secondary">
          <Col xs={12} md={2} className="mt-4 d-flex justify-content-center">
            <Image
              src="./public/avatar.png"
              alt="Profile Icon"
              className="profile-img"
            />
          </Col>

          <Col xs={12} md={10} className="mt-4">
            <Form.Group controlId="profileName">
              <Form.Control
                type="text"
                className="w-75 bg-secondary border-0 text-light"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
              />
            </Form.Group>

            {/* Language Selector */}
            <div className="mt-4 pb-4 border-bottom border-secondary">
              <Form.Label className="text-secondary">Language:</Form.Label>
              <Form.Control
                as="select"
                className="w-50 bg_black text-black"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Italian</option>
                <option>Spanish</option>
                <option>French</option>
              </Form.Control>
            </div>

            <div className="py-4 pb-5 border-bottom border-secondary">
              <p className="h5 text-secondary mb-5">Maturity Settings:</p>
              <span className="text-light bg_gray p-3 h5">
                ALL MATURITY RATINGS
              </span>
              <p className="mt-4 text-light">
                Show titles of all maturity ratings for this profile.
              </p>
              <Button variant="outline-secondary" className="px-4 py-2">
                <span className="h5 gray-text">EDIT</span>
              </Button>
            </div>

            <div className="py-4">
              <p className="h5 text-secondary mb-2">Autoplay Control</p>
              <Form.Check
                type="checkbox"
                id="autoplayNext"
                label="Autoplay next episode in a series on all devices."
                checked={autoplayNext}
                onChange={() => setAutoplayNext(!autoplayNext)}
                className="text-light"
              />
              <Form.Check
                type="checkbox"
                id="autoplayPreviews"
                label="Autoplay previews while browsing on all devices."
                checked={autoplayPreviews}
                onChange={() => setAutoplayPreviews(!autoplayPreviews)}
                className="text-light"
              />
            </div>
          </Col>
        </Row>

        <div className="mt-5 d-flex justify-content-start border-top border-secondary pt-3">
          <Button
            variant="outline-secondary"
            className="px-4 py-2 me-5 bg_black"
          >
            <span className="h5 gray-text">SAVE</span>
          </Button>
          <Button
            variant="outline-secondary"
            className="px-4 py-2 me-5 bg_black"
          >
            <span className="h5 gray-text">CANCEL</span>
          </Button>
          <Button variant="outline-secondary" className="px-4 py-2 bg_black">
            <span className="h5 gray-text">DELETE PROFILE</span>
          </Button>
        </div>
      </Container>
    </div>
  );
};
export default EditProfile;
