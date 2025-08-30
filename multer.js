const formData = new FormData();
formData.append("image", file); 

const res = await fetch("http://localhost:5000/upload", {
  method: "POST",
  body: formData,
});

const data = await res.json();
console.log("Cloudinary URL:", data.url);
