function Profile(props) {
  return (
    <>
      <h1>{props.profileName}</h1>
      <p>{props.job}</p>
      {props.interest.map((val, ind) => (
        <div key={ind}>{val}</div>
      ))}
    </>
  );
}

export default Profile;
