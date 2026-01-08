import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { baseURL, baseAPI } from "../services/api";

interface Url {
  id: string;
  longUrl: string;
  shortCode: string;
  clicks: number;
  createdAt: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [urls, setUrls] = useState<Url[]>([]);
  const [longUrl, setLongUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [limitReached, setLimitReached] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);

  // Fetch URLs
  const fetchUrls = async () => {
    try {
      const res = await axios.get(baseAPI + "/url/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUrls(res.data);

      if (res.data.length >= 100) {
        setLimitReached(true);
      } else {
        setLimitReached(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  // Create Short URL
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!longUrl.trim()) return alert("Please enter a URL");

    if (limitReached) {
      alert("Free tier limit reached (100 URLs). Please upgrade to continue.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post(
        baseAPI + "/url/shorten",
        { longUrl },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLongUrl("");
      fetchUrls();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to shorten URL");
    } finally {
      setLoading(false);
    }
  };

  // Delete URL
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this URL?")) return;

    try {
      await axios.delete(`${baseAPI}/url/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchUrls();
    } catch (err) {
      alert("Failed to delete URL");
    }
  };

  // Copy Short URL
  const copyToClipboard = (shortCode: string) => {
    const fullUrl = `${window.location.origin}/${shortCode}`;
    navigator.clipboard.writeText(fullUrl);
    alert("Copied to clipboard");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Create URL */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <form onSubmit={handleCreate} className="flex gap-4">
          <input
            type="url"
            placeholder="Paste your long URL here..."
            className="flex-1 border p-2 rounded"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Shortening..." : "Shorten"}
          </button>
        </form>

        {error && (
          <p className="text-red-600 mt-2 text-sm">
            {error}
          </p>
        )}

        {limitReached && (
          <p className="text-yellow-600 mt-2 text-sm">
            You have reached the free tier limit (100 URLs). Please upgrade to
            continue.
          </p>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">Original URL</th>
              <th className="p-3">Short Code</th>
              <th className="p-3">Short URL</th>
              <th className="p-3">Clicks</th>
              <th className="p-3">Created</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {urls.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  No URLs created yet
                </td>
              </tr>
            )}

            {urls.map((url) => (
              <tr key={url.id} className="border-t hover:bg-gray-50">
                <td className="p-3 max-w-xs truncate" title={url.longUrl}>
                  {url.longUrl}
                </td>

                <td className="p-3 font-mono">{url.shortCode}</td>

                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <a
                      href={`${baseURL}/${url.shortCode}`}
                      target="_blank"
                      className="text-blue-600 hover:underline"
                    >
                      {baseURL}/{url.shortCode}
                    </a>
                    <button
                      onClick={() => copyToClipboard(url.shortCode)}
                      className="text-xs bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    >
                      Copy
                    </button>
                  </div>
                </td>

                <td className="p-3">{url.clicks}</td>

                <td className="p-3">
                  {new Date(url.createdAt).toLocaleDateString()}
                </td>

                <td className="p-3">
                  <button
                    onClick={() => handleDelete(url.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;