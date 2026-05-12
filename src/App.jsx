import { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      alert("Only images allowed!");
      return;
    }

    setFile(selected);
  };

  const generateCaption = async () => {
    if (!file) return;

    setLoading(true);
    setResult("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        "https://ai-viral-caption-system.onrender.com/generate-caption",
        formData
      );

      setResult(res.data.caption);
    } catch (err) {
      console.log(err);
      alert("Error generating caption");
    }

    setLoading(false);
  };

  const copyCaption = () => {
    navigator.clipboard.writeText(result);
    alert("Copied!");
  };

  const openTikTok = () => {
    window.open("https://www.tiktok.com/upload", "_blank");
  };

  // SHARE FUNCTIONS
  const shareToX = () => {
    const text = encodeURIComponent(result);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, "_blank");
  };

  const shareToFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank"
    );
  };


  const shareToInstagram = () => {
    alert("Instagram does not support direct web sharing.\nCaption copied!");
    navigator.clipboard.writeText(result);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* TITLE */}
        <h1 style={styles.title}>🔥 AI Viral Caption Generator</h1>
        <p style={styles.subtitle}>
          Upload image → get viral TikTok captions instantly
        </p>

        {/* UPLOAD */}
        <div style={styles.uploadBox}>
          <input type="file" accept="image/*" onChange={handleUpload} />
        </div>

        {/* GENERATE */}
        <button onClick={generateCaption} style={styles.generateBtn}>
          {loading ? "AI is thinking..." : "Generate Caption"}
        </button>

        {/* RESULT */}
        {result && (
          <div style={styles.resultBox}>

            <pre style={styles.caption}>{result}</pre>

            {/* MAIN ACTIONS */}
            <div style={styles.buttonRow}>
              <button onClick={copyCaption} style={styles.copyBtn}>
                Copy
              </button>

              <button onClick={openTikTok} style={styles.tiktokBtn}>
                TikTok
              </button>
            </div>

            {/* SHARE ACTIONS */}
            <div style={styles.shareRow}>
              <button onClick={shareToX} style={styles.xBtn}>
                X
              </button>

              <button onClick={shareToFacebook} style={styles.fbBtn}>
                Facebook
              </button>


              <button onClick={shareToInstagram} style={styles.igBtn}>
                Instagram
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f0f0f, #1a1a1a)",
    fontFamily: "Arial",
  },

  card: {
    width: "420px",
    background: "#121212",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
    textAlign: "center",
    color: "#fff",
  },

  title: {
    fontSize: "22px",
    marginBottom: "6px",
  },

  subtitle: {
    fontSize: "13px",
    color: "#aaa",
    marginBottom: "20px",
  },

  uploadBox: {
    padding: "15px",
    border: "1px dashed #444",
    borderRadius: "10px",
    marginBottom: "15px",
  },

  generateBtn: {
    width: "100%",
    padding: "12px",
    background: "#ff0050",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  resultBox: {
    marginTop: "20px",
    padding: "15px",
    background: "#1e1e1e",
    borderRadius: "12px",
    textAlign: "left",
  },

  caption: {
    fontSize: "14px",
    lineHeight: "1.5",
    whiteSpace: "pre-wrap",
  },

  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  shareRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
    marginTop: "12px",
  },

  copyBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#333",
    color: "#fff",
    cursor: "pointer",
  },

  tiktokBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#000",
    color: "#fff",
    cursor: "pointer",
  },

  xBtn: {
    padding: "8px",
    background: "#1DA1F2",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  fbBtn: {
    padding: "8px",
    background: "#1877F2",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  waBtn: {
    padding: "8px",
    background: "#25D366",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  igBtn: {
    padding: "8px",
    background: "#E1306C",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default App;