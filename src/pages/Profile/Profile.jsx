import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const indianStates = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal"
];

const Profile = () => {
  const navigate = useNavigate();
  const session = JSON.parse(sessionStorage.getItem("user"));
  const clientId = session?.user_id;
  const userType = session?.userType || "client";

  const [profile, setProfile] = useState({
    user_type: userType,
    user_id: clientId || "",
    Full_Name: "",
    Mobile_Number: "",
    Email: "",
    User_Password: "",
    Profession: "",
    Address_1: "",
    Address_2: "",
    User_state: "",
    City: "",
    Pincode: "",
    Reffered_by: "",
  });

  const [preview, setPreview] = useState(""); 
  const [profileImage, setProfileImage] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (!clientId) return;

    fetch("https://lawoctor.vercel.app/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_type: userType, user_id: clientId }),
    })
      .then(res => res.json())
      .then(data => {
        if (data?.data) {
          setProfile(prev => ({ ...prev, ...data.data }));
        }
      })
      .catch(err => console.error(err));
  }, [clientId]);

  const handleChange = e => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleFileChange = e => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdate = () => {
    const payload = {
      user_id: clientId,
      user_type: userType,
      Address_1: profile.Address_1,
      Address_2: profile.Address_2,
      City: profile.City,
      Email: profile.Email,
      Full_Name: profile.Full_Name,
      Mobile_Number: profile.Mobile_Number,
      Pincode: profile.Pincode,
      Profession: profile.Profession,
      Reffered_by: profile.Reffered_by,
      User_Password: profile.User_Password,
      User_state: profile.User_state,
    };

    fetch("https://lawoctor.vercel.app/edit_profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(res => res.json())
      .then(() => {
        alert("Profile updated successfully!");
        setIsEditMode(false);
        navigate("/home"); 
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="min-h-screen bg-[#144D94] text-white font-sans p-10 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Profile</h1>
          {!isEditMode && (
            <button
              onClick={() => setIsEditMode(true)}
              className="bg-yellow-400 text-[#144D94] px-4 py-2 rounded-lg hover:bg-yellow-300"
            >
              Edit
            </button>
          )}
        </div>
        <div className="flex flex-col items-center mb-8">
          {isEditMode ? (
            <>
              <input
                id="profileUpload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <label
                htmlFor="profileUpload"
                className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-gray-300 cursor-pointer"
              >
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                    Click to Upload
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-yellow-400 text-[#144D94] px-2 py-1 rounded-full text-sm">
                  ✎
                </div>
              </label>
            </>
          ) : (
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-300">
              {preview ? (
                <img src={preview} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No Image
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries({
            Full_Name: "Full Name",
            Mobile_Number: "Mobile Number",
            Email: "Email",
            User_Password: "Password",
            Profession: "Profession",
            Address_1: "Address Line 1",
            Address_2: "Address Line 2",
            City: "City",
            Pincode: "Pincode",
            Reffered_by: "Referred By",
          }).map(([key, label]) => (
            <div key={key}>
              <label className="block mb-1">{label}</label>
              {isEditMode ? (
                <input
                  type="text"
                  name={key}
                  value={profile[key] || ""}
                  onChange={handleChange}
                  className="w-full bg-gray-300 text-black rounded-lg px-4 py-2 focus:outline-none"
                />
              ) : (
                <p className="bg-white text-black px-4 py-2 rounded-lg">{profile[key]}</p>
              )}
            </div>
          ))}

          <div>
            <label className="block mb-1">State</label>
            {isEditMode ? (
              <select
                name="User_state"
                value={profile.User_state || ""}
                onChange={handleChange}
                className="w-full bg-gray-300 text-black rounded-lg px-4 py-2 focus:outline-none"
              >
                <option value="">Select State</option>
                {indianStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            ) : (
              <p className="bg-white text-black px-4 py-2 rounded-lg">{profile.User_state}</p>
            )}
          </div>
        </div>

        {isEditMode && (
          <div className="mt-10 text-center">
            <button
              onClick={handleUpdate}
              className="bg-yellow-400 hover:bg-yellow-500 text-[#144D94] font-semibold px-8 py-3 rounded-xl shadow-lg"
            >
              Update Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;