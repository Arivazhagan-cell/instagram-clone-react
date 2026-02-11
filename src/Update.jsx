import axios from 'axios';
import React, { useEffect, useState } from 'react';

function Update() {
  const [update, setupdate] = useState({
    username: "",
    Bio: ""
  });

  useEffect(() => {
    axios.get('http://localhost:3000/profile')
      .then((response) => {
        setupdate(response.data);
      })
      .catch((err) => console.log(err));
  }, []);

  function handleOnChange(e) {
    setupdate(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  const handleupdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put('http://localhost:3000/profile', update);
      console.log("Updated");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form
      onSubmit={handleupdate}
      className="bg-amber-200 w-96 p-6 rounded-lg shadow-md mx-auto mt-20"
    >
      <h2 className="text-xl font-semibold mb-4 text-center">
        Update Profile
      </h2>

      <h2>Current username: {update.username}</h2>
      <h2>Current Bio: {update.Bio}</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Username
        </label>
        <input
          type="text"
          value={update.username}
          name="username"
          onChange={handleOnChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-1">
          Bio
        </label>
        <input
          type="text"
          value={update.Bio}
          name="Bio"
          onChange={handleOnChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
      >
        Update
      </button>
    </form>
  );
}

export default Update;
