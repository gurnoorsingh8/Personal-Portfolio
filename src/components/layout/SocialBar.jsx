import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import './SocialBar.css';

const socialLinks = [
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/gurnoorsingh8',
    icon: <FaLinkedinIn />,
    className: 'social-bar__link--linkedin',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/gurnoorsingh8',
    icon: <FaGithub />,
    className: 'social-bar__link--github',
  },
  {
    label: 'Gmail',
    url: 'mailto:gurnoor.job@gmail.com',
    icon: <SiGmail />,
    className: 'social-bar__link--gmail',
  },
];

function SocialBar() {
  return (
    <div className="social-bar">
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-bar__link ${link.className}`}
        >
          <span className="social-bar__icon">{link.icon}</span>
          <span className="social-bar__text">{link.label}</span>
        </a>
      ))}
    </div>
  );
}

export default SocialBar;