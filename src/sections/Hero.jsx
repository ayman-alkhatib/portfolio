import styles from "./Hero.module.css";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";

function Hero() {
  return (
    <div className={styles.heroSection}>
      <div className="container">
      {/* <img src="/image4.JPG" alt="Ayman Alkhatib" className={styles.profileImage} /> */}
      <div className={styles.introText}>
        Hi, I am <br />
        <span className={styles.name}>Ayman Alkhatib</span> <br />
        <span className={styles.role}>Front-end Developer / UI Designer</span>
      </div>
      <div className={styles.icons}>
        <ul className={styles.iconList}>
          <li>
            <div className={styles.iconBox}>
              <FaLinkedinIn size={30} style={{ color: "#000000" }} />
            </div>
          </li>
          <li>
            <div className={styles.iconBox}>
              <MdOutlineAlternateEmail size={30} style={{ color: "#000000" }} />
            </div>
          </li>
          <li>
            <div className={styles.iconBox}>
              <FaGithub size={30} style={{ color: "#000000" }} />
            </div>
          </li>
        </ul>
      </div>
      </div>
    </div>
  );
}

export default Hero;
