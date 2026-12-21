import { MapPin, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import "./ContactInfo.css";

const ContactInfo = () => {
  return (
    <>



      <div className="info-item">
        <Mail className="info-icon" />

        <div>
          <h4>Email</h4>
          <p>db5608174@gmail.com</p>
        </div>
      </div>

      <div className="info-item">
        <Phone className="info-icon" />

        <div>
          <h4>Phone</h4>
          <p>+91 7690041917</p>
        </div>
      </div>

      <div className="info-item">
        <MapPin className="info-icon" />

        <div>
          <h4>Location</h4>
          <p>Bikaner, India</p>
        </div>
      </div>

      <a
        href="https://github.com/deepak-1252-git"
        target="_blank"
        rel="noreferrer"
        className="info-item info-link"
      >
        <FaGithub className="info-icon" />

        <div>
          <h4>GitHub</h4>
          <p>deepak-1252-git</p>
        </div>
      </a>

      <a
        href="https://www.linkedin.com/in/deepak-bairwa-72a0b232a"
        target="_blank"
        rel="noreferrer"
        className="info-item info-link"
      >
        <FaLinkedin className="info-icon" />

        <div>
          <h4>LinkedIn</h4>
          <p>deepak-bairwa</p>
        </div>
      </a>

    </>
  );
};

export default ContactInfo;