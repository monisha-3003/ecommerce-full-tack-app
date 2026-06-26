export const getImageUrl = (image) => {
  if (!image) return "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=80";
  if (image.startsWith("http")) return image;
  return `${import.meta.env.VITE_UPLOAD_URL || "http://localhost:5000"}${image}`;
};

export const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
