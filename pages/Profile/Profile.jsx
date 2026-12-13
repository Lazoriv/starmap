import Button from "../../components/Button/Button";
import "./Profile.scss";

const Profile = ({ user, currentLesson, onLogout }) => {
  return (
    <main className="profile">
      <section className="profile__panel">
        <p className="profile__eyebrow">My cabinet</p>
        <h2>{user}</h2>
        <div className="profile__info">
          <span>Current lesson</span>
          <strong>{currentLesson.replace("lesson", "Lesson ")}</strong>
        </div>
        <Button className="btn" onClick={onLogout}>
          Logout
        </Button>
      </section>
    </main>
  );
};

export default Profile;
