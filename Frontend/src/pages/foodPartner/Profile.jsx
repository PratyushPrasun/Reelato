import React, { useState, useEffect } from "react";
import "../../styles/profile.css";
import { useParams } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems);
      });
  }, [id]);

  return (
    <main className="profile-page">
      {/* Header */}
      <section className="profile-header">
        <div className="profile-meta">
          <img
            className="profile-avatar"
            src="https://img.freepik.com/premium-photo/memoji-emoji-handsome-smiling-man-white-background_826801-7003.jpg?semt=ais_hybrid&w=740&q=80"
            alt="profile avatar"
          />

          <div className="profile-info">
            <h1 className="profile-name">{profile?.name}</h1>
            <p className="profile-address">{profile?.address}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="stat-label">Total Meals</span>
            <span className="stat-value">{profile?.totalMeals}</span>
          </div>
          <div className="profile-stat">
            <span className="stat-label">Customers Served</span>
            <span className="stat-value">{profile?.customersServed}</span>
          </div>
        </div>
      </section>

      <hr className="profile-sep" />

      {/* Video Grid */}
      <section className="profile-grid">
        {videos.map((v) => (
          <div key={v.id} className="profile-grid-item">
            <video
              className="profile-grid-video"
              src={v.video}
              muted
              loop
              autoPlay
            />
          </div>
        ))}
      </section>
    </main>
  );
};

export default Profile;
