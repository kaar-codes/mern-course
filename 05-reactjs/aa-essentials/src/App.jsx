// import React from "react";
// import Nav from "./Nav.jsx";
import Profile from "./Profile.jsx";
import Profiles from "./data/profiles.json" with { type: "json" };

function App() {
  // const [profileName, setProfileName] = React.useState("");
  // const [password, setPassword] = React.useState("");
  console.log(Profiles);
  return (
    <>
      {/* <Nav profileName={profileName} password={password} />
      <input type="text" id="profile" placeholder="User Profile name here" />
      <input type="password" id="password" placeholder="Enter Password here" />
      <button
        onClick={() => {
          const inputValForProfile = document.getElementById("profile");
          const inputValForPassword = document.getElementById("password");
          setProfileName(inputValForProfile.value);
          setPassword(inputValForPassword.value);
        }}
      >
        Save
      </button> */}

      <Profile
        profileName="Logesh"
        job="software developer"
        interest={["binge watch netflix", "making websites", "watching movies"]}
      />
    </>
  );
}

export default App;
