import React, { useRef, useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase';
import { toast } from 'react-hot-toast';

const AdminEditableImage = ({ src, alt, className, isAdmin, onUpload, uploadPath }) => {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const toastId = toast.loading("Uploading image...");
    
    try {
      const storageRef = ref(storage, uploadPath || `images/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      onUpload(url);
      toast.success("Image uploaded!", { id: toastId });
    } catch (err) {
      console.error(err);
      toast.error("Upload failed", { id: toastId });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className={`relative group ${className}`}>
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      {isAdmin && (
        <div 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); fileInputRef.current?.click(); }}
          className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-inner cursor-pointer backdrop-blur-sm z-50 rounded-xl"
        >
          <span className="text-white text-[10px] font-black tracking-widest uppercase mb-1">
            {uploading ? "Uploading..." : "Upload New Image"}
          </span>
          <span className="text-gray-400 text-[8px] font-bold tracking-wider uppercase">
            Click to replace
          </span>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange}
          />
        </div>
      )}
    </div>
  );
};

export default AdminEditableImage;
