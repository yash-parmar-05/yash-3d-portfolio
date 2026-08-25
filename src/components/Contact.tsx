import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Contact Details</h4>
            <p>
              <a
                href="mailto:yashparmar281205@gmail.com"
                data-cursor="disable"
              >
                Email — yashparmar281205@gmail.com
              </a>
            </p>
            <p>
              <a
                href="tel:+919913164374"
                data-cursor="disable"
              >
                Phone — +91 9913164374
              </a>
            </p>
            <p>Location — Surat, Gujarat</p>
            <h4>Education</h4>
            <p>
              BCA, MKBU University, Bhavnagar — 2023–2026 (CGPA: 7.27)
            </p>
            <p>
              Higher Secondary School, Shree Sahajanand Gurukul, Akvada — 2023 (80%)
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/yash-parmar-05"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/yash-parmar-960ab840b/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/yashhhh__111"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Yash Parmar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
