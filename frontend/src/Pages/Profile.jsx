import { useEffect, useState } from "react";
import api from "../api/axios";

const Profile = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => setData(res.data))
      .catch(() => alert("Unauthorized"));
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default Profile;
