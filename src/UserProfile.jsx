import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./UserProfile.module.css";

function UseProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchUser = async () => {
    setLoading(true);
    const response = await axios.get("https://randomuser.me/api");
    setUser(response.data.results[0]);
    setLoading(false);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className={styles.card}>
      <img src={user.picture.medium} alt="User"></img>
      <h2>
        {user.name.first} {user.name.last}
      </h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <button onClick={fetchUser}>Load New User</button>
    </div>
  );
}
export default UseProfile;
