function Nav(props) {
  const GeneralNav = function () {
    const navMenus = ["Home", "About", "Contact"];
    return navMenus.map((menu, index) => <li key={index}>{menu}</li>);
  };

  return props.profileName !== "" &&
    props.profileName === "Logesh" &&
    props.password === "123" ? (
    <ul>
      <GeneralNav />
      <li>{props.profileName}</li>
    </ul>
  ) : (
    <ul>
      <GeneralNav />
      <li>Sign In</li>
      <li>Sign Up</li>
    </ul>
  );
}

export default Nav;
