import { useState } from "react";
import axios from "axios";
import { FiCopy, FiMail } from "react-icons/fi";
import { ClipLoader } from "react-spinners";

function App() {
  const [email, setEmail] = useState("");
  const [reply, setReply] = useState("");
  const [tone, setTone] = useState("professional");
  const [loading, setLoading] = useState(false);
  const [length, setLength] = useState("medium");

  const generateReply = async () => {
    if (!email.trim()) return;

    try {
      setLoading(true);

      const response = await axios.post(
        "https://ai-email-reply-generator-apk2.onrender.com/generate",
        {
          email,
          tone,
          length,
        }
      );

      setReply(response.data.reply);
    } catch (error) {
      console.error(error);
      alert("Failed to generate reply");
    } finally {
      setLoading(false);
    }
  };

  const copyReply = () => {
    navigator.clipboard.writeText(reply);
    alert("Reply copied!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white mb-3">
            AI Email Reply Generator
          </h1>

          <p className="text-slate-400 text-lg">
            Generate professional email replies instantly with AI
          </p>
        </div>

        <div className="bg-slate-800/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-slate-700">

          <div className="flex items-center gap-3 mb-4">
            <FiMail className="text-blue-400 text-xl" />
            <h2 className="text-white text-xl font-semibold">
              Email Content
            </h2>
          </div>

          <textarea
            rows={10}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Paste the email here..."
            className="w-full p-4 rounded-2xl bg-slate-900 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />

          <div className="mt-2 text-right text-slate-400 text-sm">
            {email.length} characters
          </div>

          <div className="mt-6 flex flex-col md:flex-row gap-4">

            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="bg-slate-900 text-white border border-slate-700 rounded-xl px-4 py-3"
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="formal">Formal</option>
              <option value="casual">Casual</option>
            </select>
            <select
  value={length}
  onChange={(e) => setLength(e.target.value)}
  className="bg-slate-900 text-white border border-slate-700 rounded-xl px-4 py-3"
>
  <option value="short">Short</option>
  <option value="medium">Medium</option>
  <option value="detailed">Detailed</option>
</select>

<button
  onClick={generateReply}
  disabled={loading}
  className="
    bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
    hover:scale-105
    transition-all duration-300
    text-white font-semibold
    px-8 py-4 rounded-2xl
    shadow-[0_0_30px_rgba(139,92,246,0.4)]
    hover:shadow-[0_0_40px_rgba(139,92,246,0.7)]
    flex items-center justify-center gap-3
    min-w-[220px]
    disabled:opacity-70
    disabled:cursor-not-allowed
  "
>
  {loading ? (
    <>
      <ClipLoader size={20} color="#ffffff" />
      Generating...
    </>
  ) : (
    <>✨ Generate Reply</>
  )}
</button>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-3">

              <h2 className="text-white text-xl font-semibold">
                Generated Reply
              </h2>

              {reply && (
                <button
                  onClick={copyReply}
                  className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-white"
                >
                  <FiCopy />
                  Copy
                </button>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 min-h-[220px] text-slate-200 whitespace-pre-wrap shadow-inner">              {reply ||
                "Your AI-generated email reply will appear here..."}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;