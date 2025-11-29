import React, { useState } from "react";
import axios from "axios";

export default function SimpleRandomUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://randomuser.me/api/");
      setUser(res.data.results[0]);
    } catch (err) {
      alert("Ошибка загрузки");
    }
    setLoading(false);
  };

  let buttonText = "";
  if (loading === true) {
    buttonText = "Loading...";
  } else {
    buttonText = "Get User";
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Random User</h2>

          <button   
            onClick={fetchUser}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {buttonText}
          </button>
        </div>
        

        {user && (
          <div className="text-center">
            <img
              src={user.picture.large}
              alt="User"
              className="w-24 h-24 rounded-full mx-auto mb-3"
            />
            <h3 className="font-semibold text-lg">
              {user.name.first} {user.name.last}
            </h3>
            <p className="text-gray-600 text-sm">{user.email}</p>
            <p className="text-gray-500 text-sm mt-1">{user.location.country}</p>
          </div>
        )}
      </div>
    </div>
  );
}
