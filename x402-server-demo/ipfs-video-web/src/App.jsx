import React, { useState } from "react";
import VideoPlayer from "./VideoPlayer";

const EXAMPLE =
  "https://turquoise-defensive-turkey-466.mypinata.cloud/ipfs/Qmb9Di6QavPgssa6HXAsJmrhXh7YFfML7qXGwXL9TmemgJ";

export default function App() {
  const [url, setUrl] = useState(EXAMPLE);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h2>IPFS Video Viewer</h2>

      <p>
        Nhập URL IPFS hoặc dán đường link gateway (ví dụ pinata / ipfs.io). Ví
        dụ mặc định được nạp bên dưới.
      </p>

      <div style={{ marginBottom: 12 }}>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://... or ipfs://<CID>"
          style={{ width: "80%", padding: 8, fontSize: 14 }}
        />
        <button
          onClick={() => setUrl(url)}
          style={{ marginLeft: 8, padding: "8px 12px" }}
        >
          Xem
        </button>
      </div>

      <VideoPlayer url={url} />

      <hr />
      <p style={{ color: "#666" }}>
        Ghi chú: nếu bạn dùng <code>ipfs://</code> CID thì ứng dụng sẽ chuyển
        sang gateway <code>https://ipfs.io/ipfs/...</code>.
      </p>
    </div>
  );
}
