import React, { useRef, useState } from "react";
import axios from "axios";

const Avatar = ({ user, setUser, size = 80 }) => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(user?.photoUrl || "");

  if (!user) return null;

  const firstLetter = user.firstName?.charAt(0).toUpperCase();

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 🔥 instant preview
    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);

    // 🔥 backend upload
    const formData = new FormData();
    formData.append("photo", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/upload-photo",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      // backend থেকে updated photoUrl আসবে
      setUser((prev) => ({
        ...prev,
        photoUrl: res.data.photoUrl,
      }));
    } catch (error) {
      console.error("Upload failed", error);
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "#6366f1",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontWeight: "bold",
        fontSize: size / 2.5,
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      {preview ? (
        <img
          src={preview}
          alt="avatar"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        firstLetter
      )}

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
};

export default Avatar;
