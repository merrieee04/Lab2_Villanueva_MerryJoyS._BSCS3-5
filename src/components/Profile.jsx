import "./Profile.css";

function Profile() {
  const name = "Katherine Johnson";
  const job = "NASA Mathematician";
  const achievements = "She calculated and analyzed the flight paths of many spacecraft during her more than three decades with the U.S. space program. Her work helped send astronauts to the Moon.";

  return (
    <div className="profile">
      <img
        src="https://i.imgur.com/MK3eW3Am.jpg"
        alt={name}
      />
      <h2>{name}</h2>
      <h3>{job}</h3>
      <p>{achievements}</p>
    </div>
  );
}

export default Profile;
