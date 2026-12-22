import "../styles/homepage.scss";
import Header from "./header";
import linkedInIcon from "../assets/icons/linkedin.svg";
import githubIcon from "../assets/icons/github.svg";
import profilePhoto from "../assets/photos/profilnaSlika.jpg";

const HomePage = () => {
  return (
    <div className="homePage">
      <Header />
      <div className="homePage-content">
        <div className="homePage-about">
          <div>
            <h1>Hi, I'm Stefan Mrdalj</h1>
            <h2>Frontend Developer</h2>
            <p>
              I'm a Frontend Developer specializing in React, JavaScript, and TypeScript. I enjoy building responsive,
              user-friendly web applications with clean, maintainable code and a focus on delivering a great user
              experience.
            </p>
            <div className="homePage-buttons">
              <button>Hire me</button>
              <button>View my projects</button>
            </div>
          </div>
          <div className="homePage-photo">
            <img src={profilePhoto} alt="Stefan Mrdalj" />
          </div>
        </div>
        <div className="homePage-icons">
          <a
            href="https://www.linkedin.com/in/stefan-mrdalj-frontend/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my LinkedIn profile"
          >
            <img src={linkedInIcon} alt="linkedIn" />
          </a>
          <a
            href="https://github.com/stefanmrdalj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my GitHub profile"
          >
            <img src={githubIcon} alt="github" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
