import { useParams } from "react-router-dom";
import ReactPlayer from "react-player";
import "./Trailer.css";
import React from "react";

const Trailer = () => {
  const { ytTrailerId } = useParams();

  return (
    <div className="react-player-container">
      <ReactPlayer
        url={
          ytTrailerId ? `https://www.youtube.com/watch?v=${ytTrailerId}` : null
        }
        controls
        playing={!!ytTrailerId}
        muted
        width="100%"
        height="100%"
        onError={(e) => console.log("Video error:", e)}
      />
    </div>
  );
};

export default Trailer;
