import "./Profile.css";
import { ChevronLeft, ChevronRight } from "@boxicons/react";

function Profile(props) {
  return (
    <div className="card">
      <ChevronRight className="arrow arrow-right" />
      <ChevronLeft className="arrow arrow-left" />
      <div className="details">
        <h3>Profile Name</h3>
        <p>Job here</p>
      </div>
      <hr />
      <p>INTERESTS</p>
      <div className="interest-container">
        <div className="interest">Typography</div>
        <div className="interest">Film Photography</div>
        <div className="interest">Interest Here</div>
        <div className="interest">Interest Here</div>
      </div>
    </div>
  );
}

export default Profile;
