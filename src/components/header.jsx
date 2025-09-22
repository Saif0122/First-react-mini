import '../App.css';


const Header = ({title, navItems }) => {
  return (
    <header className="header">
      <nav className="navbar">
        <h1>{title}</h1>
        <ul className="nav-links">
          {navItems.map((item, index) => (
            <li key={index}><a href={item.link}>{item.name}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}


export default Header;