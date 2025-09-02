import React from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

const Settings = () => {
  return (
    <main className="bg-light vh-100">
      <Container className="pt-3">
        <h2 className="pl-3">Account</h2>

        <Container className="border-top border-secondary pt-3">
          <Row>
            <Col xs={12} md={3}>
              <p className="h6 text-secondary">MEMBERSHIP & BILLING</p>
              <button className="bg_gray2 border-0 py-2">
                Cancel Membership
              </button>
            </Col>
            <Col xs={12} md={9}>
              <div className="d-md-flex justify-content-between mb-2">
                <div className="d-flex justify-content-between border-bottom border-secondary w-100">
                  <div>
                    <p className="mb-1">
                      <strong>student@strive.school</strong>
                    </p>
                    <p className="mb-1 text-secondary">Password: ********</p>
                    <p className="mb-1 text-secondary">Phone: 321 044 1279</p>
                  </div>
                  <div>
                    <a href="#" className="link-blue d-block">
                      Change account email
                    </a>
                    <a href="#" className="link-blue d-block">
                      Change password
                    </a>
                    <a href="#" className="link-blue d-block">
                      Change phone number
                    </a>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between border-bottom border-secondary mb-1">
                <div>
                  <p className="mb-1">
                    <Image
                      src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                      alt="PayPal"
                      width="60"
                    />
                    <strong> admin@strive.school</strong>
                  </p>
                </div>
                <div>
                  <a href="#" className="link-blue d-block">
                    Update payment info
                  </a>
                  <a href="#" className="link-blue d-block">
                    Billing details
                  </a>
                </div>
              </div>

              <div className="d-flex justify-content-between text-end">
                <div></div>
                <div className="text-end">
                  <a href="#" className="link-blue d-block">
                    Redeem gift card or promo code
                  </a>
                  <a href="#" className="link-blue d-block">
                    Where to buy gift Cards
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        <Container className="border-top border-secondary py-3">
          <Row className="border-bottom border-secondary py-3">
            <Col xs={12} md={3}>
              <p className="h6 text-secondary m-0">PLAN DETAILS</p>
            </Col>
            <Col xs={12} md={9}>
              <div className="d-flex justify-content-between">
                <div>
                  <span className="mb-1">
                    <strong className="me-1">Premium</strong>
                  </span>
                  <button className="bg_gray2 border-0 border-dark py-1 ml-2">
                    ULTRA HD
                  </button>
                </div>
                <div>
                  <a href="#" className="link-blue">
                    Change plan
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        <Container className="pb-3 border-bottom border-secondary">
          <Row>
            <Col xs={12} md={3} className="px-4">
              <p className="h6 text-secondary m-0">SETTINGS</p>
            </Col>
            <Col xs={12} md={9}>
              <div className="d-flex justify-content-between">
                <div>
                  <a href="#" className="link-blue d-block">
                    Parental controls
                  </a>
                  <a href="#" className="link-blue d-block">
                    Test participation
                  </a>
                  <a href="#" className="link-blue d-block">
                    Manage download devices
                  </a>
                  <a href="#" className="link-blue d-block">
                    Activate a device
                  </a>
                  <a href="#" className="link-blue d-block">
                    Recent device streaming activity
                  </a>
                  <a href="#" className="link-blue d-block">
                    Sign out of all devices
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        <Container className="pt-3">
          <Row>
            <Col xs={12} md={3}>
              <p className="h6 text-secondary px-3 m-0">MY PROFILE</p>
            </Col>
            <Col xs={12} md={9}>
              <div className="d-flex justify-content-between mb-3">
                <div>
                  <Image src="./public/avatar.png" alt="profile" width="40" />
                  <span>
                    <strong> Strive Student</strong>
                  </span>
                </div>
                <div>
                  <a href="#" className="link-blue d-block">
                    Manage profiles
                  </a>
                  <a href="#" className="link-blue d-block">
                    Add profile email
                  </a>
                </div>
              </div>
              <Row>
                <Col xs={12} md={5}>
                  <a href="#" className="link-blue d-block">
                    Language
                  </a>
                  <a href="#" className="link-blue d-block">
                    Playback settings
                  </a>
                  <a href="#" className="link-blue d-block">
                    Subtitle appearance
                  </a>
                </Col>
                <Col xs={12} md={7}>
                  <a href="#" className="link-blue d-block">
                    Viewing activity
                  </a>
                  <a href="#" className="link-blue d-block">
                    Ratings
                  </a>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </Container>
    </main>
  );
};

export default Settings;
