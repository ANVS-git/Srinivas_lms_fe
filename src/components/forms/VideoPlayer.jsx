import { useEffect, useState } from "react";
import API from "../../api/axios";

function VideoPlayer({ videoMetadataId, onClose }) {
  const [videoUrl, setVideoUrl] = useState(null);

  useEffect(() => {
    let objectUrl;

    const fetchVideo = async () => {
      try {
        const response = await API.get(`/videos/stream/${videoMetadataId}`, { 
          responseType: "blob",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        objectUrl = URL.createObjectURL(response.data);
        setVideoUrl(objectUrl);
      } catch (err) {
        console.error("Failed to load video", err);
      }
    };

    fetchVideo();

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [videoMetadataId]);

  if (!videoUrl) return <p>Loading video...</p>;

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: "5px",
          right: "5px",
          zIndex: 10,
          background: "rgba(0,0,0,0.6)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "25px",
          height: "25px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        ×
      </button>

      <video
        width="400"
        height="250"
        controls
        preload="metadata"
        src={videoUrl}
        style={{ borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default VideoPlayer;
