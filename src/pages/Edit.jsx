import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getInventoryById, updateInventoryText, updateInventoryPhoto } from "../services/inventoryApi";

export default function Edit() {
  const { id } = useParams();
  const nav = useNavigate();
  // Setting default strings prevents the "uncontrolled input" warning
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    getInventoryById(id).then(data => {
      if (data) {
        setName(typeof data.inventory_name === 'string' ? data.inventory_name : "");
        setDescription(typeof data.description === 'string' ? data.description : "");
      }
    });
  }, [id]);

  const handleTextSave = async () => {
    if (!name.trim()) return alert("Name is required!");
    await updateInventoryText(id, name, description);
    alert("Text updated successfully!");
    nav("/admin");
  };

  const handlePhotoSave = async () => {
    // This strict check prevents the FileReader / Blob error!
    if (!file || !(file instanceof Blob)) {
      return alert("Please select a valid image file first!");
    }
    await updateInventoryPhoto(id, file);
    alert("Photo updated successfully!");
    nav("/admin");
  };

  return (
    <div className="form-container">
      <h2>Edit Inventory Item</h2>
      
      {/* Forced flex-column layout fixes the "shit CSS" overlapping issue */}
      <div className="edit-section" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h3>1. Update Text Data</h3>
        <input 
          value={name} 
          onChange={e => setName(e.target.value)} 
          placeholder="Name" 
          style={{ width: '100%', boxSizing: 'border-box' }}
        />
        <textarea 
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          placeholder="Description" 
          rows="4"
          style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical' }}
        />
        <button className="btn" onClick={handleTextSave}>Save Text</button>
      </div>

      <hr style={{ margin: '25px 0', borderColor: '#334155' }} />

      <div className="edit-section" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h3>2. Update Photo</h3>
        <input 
          type="file" 
          onChange={e => setFile(e.target.files[0] || null)} 
          style={{ background: '#1e293b', padding: '10px', borderRadius: '6px' }}
        />
        <button className="btn" onClick={handlePhotoSave}>Upload New Photo</button>
      </div>
    </div>
  );
}