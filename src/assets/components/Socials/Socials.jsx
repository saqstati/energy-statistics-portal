import facebook from "/src/assets/images/header/facebook-icon.svg";
import linkedin from "/src/assets/images/header/linkedin-icon.svg";
import x from "/src/assets/images/header/x-icon.svg";

const Socials = () => {
  const openExternal = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const openFacebook = () => {
    openExternal("https://www.facebook.com/geostat.ge/");
  };

  const openX = () => {
    openExternal("https://x.com/Geostat100");
  };

  const openLinkedIn = () => {
    openExternal(
      "https://ge.linkedin.com/company/national-statistics-office-of-georgia"
    );
  };

  return (
    <div className="icons">
      <img src={facebook} alt="facebook-icon" onClick={openFacebook} />
      <img src={x} alt="x-icon" onClick={openX} />
      <img src={linkedin} alt="linkedin-icon" onClick={openLinkedIn} />
    </div>
  );
};

export default Socials;
