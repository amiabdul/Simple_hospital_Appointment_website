import "./NavBar.css";
function Navbar() {
  return (
    <>
      <nav className="navContainer">
        <div className="logo">Logo</div>
        <div className="navLinks">
          <div>
            <a href="">Contact</a>
            <a href="">Services</a>
          </div>

          <div>
            <a href="">Book Appointment</a>
          </div>
        </div>
      </nav>
    </>
  );
}
export default Navbar;
