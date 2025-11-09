import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./UserProfile.module.css";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUser = () => {
    setLoading(true);
    setError("");
    axios
      .get(
        "https://randomuser.me/api?inc=name,email,phone,picture&noinfo"
      )
      .then((res) => {
        setUser(res.data.results[0]);
      })
      .catch((e) => {
        console.error(e);
        setError("Failed to load user. Try again.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        {loading && <p className={styles.muted}>Loading...</p>}
        {error && <p className={styles.error}>{error}</p>}

        {user && !loading && (
          <>
            <img
              className={styles.avatar}
              src={user.picture?.large}
              alt={`${user?.name?.first} ${user?.name?.last}`}
            />
            <h2 className={styles.name}>
              {user.name?.first} {user.name?.last}
            </h2>

            <p className={styles.field}>
              <span className={styles.label}>Email:</span>{" "}
              <a href={`mailto:${user.email}`} className={styles.link}>
                {user.email}
              </a>
            </p>

            <p className={styles.field}>
              <span className={styles.label}>Phone:</span>{" "}
              <a href={`tel:${user.phone}`} className={styles.link}>
                {user.phone}
              </a>
            </p>
          </>
        )}

        <button
          className={styles.button}
          onClick={fetchUser}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load New User"}
        </button>
      </div>
    </div>
  );
}

export default UserProfile;
