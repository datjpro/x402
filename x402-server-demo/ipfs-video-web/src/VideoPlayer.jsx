import React from "react";

function normalizeIpfsUrl(url) {
  if (!url) return "";
  url = url.trim();
  if (url.startsWith("ipfs://")) {
    // ipfs://CID/path -> https://ipfs.io/ipfs/CID/path
    return url.replace(/^ipfs:\/\//, "https://ipfs.io/ipfs/");
  }
  return url;
}

export default function VideoPlayer({ url }) {
  const src = normalizeIpfsUrl(url);

  if (!src) return <div>Không có URL video.</div>;

  return (
    <div>
      <video
        key={src}
        controls
        style={{
          maxWidth: "100%",
          height: "auto",
          border: "1px solid #ddd",
          background: "#000",
        }}
      >
        <source src={src} />
        Trình duyệt của bạn không hỗ trợ thẻ video.
      </video>
      <p style={{ fontSize: 12, color: "#555" }}>
        <strong>Source:</strong> {src}
      </p>
    </div>
  );
}
