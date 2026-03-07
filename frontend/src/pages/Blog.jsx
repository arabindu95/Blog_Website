import React from "react";

const Blog = () => {
  const uploadIMG = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("myImage", file);
    data.append("upload_preset", "first_time_use_cloudinary");
    data.append("userId", user._id);
    console.log(file);
  };
  return (
    <div className="flex items-center justify-center">
      <h1 className="">Arabindu's Blog</h1>
      <h4>file upload</h4>
      <div>
        <label className="flex items-center justify-center w-full  size-10  px-2  dark:hover:bg-gray-700 hover:bg-gray-300 bg-gray-100 dark:bg-gray-600 cursor-pointer h-10 ">
          my pro
          <input type="file" hidden onChange={uploadIMG} />
        </label>
      </div>
      <div>
        <h1>this is the last commit for git</h1>
      </div>
    </div>
  );
};

export default Blog;
