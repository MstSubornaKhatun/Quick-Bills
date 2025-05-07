import React, { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged, updateProfile } from 'firebase/auth';
import { Pencil } from 'lucide-react'; 
import userIcon from "../assets/user.png";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [success, setSuccess] = useState('');
  const [showEditForm, setShowEditForm] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setDisplayName(currentUser.displayName || '');
        setPhotoURL(currentUser.photoURL || '');
      }
    });

    return () => unsubscribe();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const auth = getAuth();
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, {
        displayName,
        photoURL
      });
      setSuccess('Profile updated successfully!');
      setShowEditForm(false); // Hide form after update
    }
  };

  const handleEditClick = () => {
    setShowEditForm(true);
    setSuccess('');
  };

  if (!user) {
    return <p className="text-center mt-10">Loading profile...</p>;
  }

  return (
    <div className="w-11/12 mx-auto py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">My Profile</h2>

      <div className="flex flex-col items-center gap-4 mb-10 relative">
      <img
                  className="w-32 h-32 rounded-full border-4 border-indigo-500"
                  src={`${user ? user.photoURL : userIcon}`}
                  alt=""
                />
        {/* Pencil Button */}
        <button
          onClick={handleEditClick}
          className="absolute bottom-24  right-[calc(50%-4rem)] bg-green-500 p-2 rounded-full hover:bg-green-600"
          title="Edit Profile"
        >
          <Pencil size={20} color="white" />
        </button>
        <h3 className="text-2xl font-semibold">{user.displayName}</h3>
        <p className="text-lg text-gray-600">{user.email}</p>
      </div>

      {showEditForm && (
        <form onSubmit={handleUpdate} className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Update Name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-4 py-2 border rounded"
          />
          <input
            type="text"
            placeholder="Update Photo URL"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            className="w-full px-4 py-2 border rounded"
          />
          <button type="submit" className="btn btn-primary w-full">
            Update Profile
          </button>
        </form>
      )}

      {success && <p className="text-green-600 text-center mt-4">{success}</p>}
    </div>
  );
};

export default Profile;