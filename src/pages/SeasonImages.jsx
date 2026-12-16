import { useEffect, useState } from "react";
import { Rise, Skeleton } from "../components/motion";

// Fades a gallery photo in once it has loaded, over a pulsing placeholder.
function GalleryImage({ className = "", ...props }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <Skeleton className="absolute inset-0 rounded-none" />}
      <img
        {...props}
        onLoad={() => setLoaded(true)}
        className={`${className} ${loaded ? "" : "!opacity-0"}`}
      />
    </>
  );
}

export default function SeasonImages({ season }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  const CLOUD_NAME = "dfe5w9fih";

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://res.cloudinary.com/${CLOUD_NAME}/image/list/${season}.json`
        );

        if (!response.ok) {
          throw new Error(`No images found with tag: "${season}"`);
        }

        const data = await response.json();
        setImages(data.resources);
      } catch (err) {
        console.error("Cloudinary Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (season) fetchImages();
  }, [season]);

  const toggleSelect = (publicId) => {
    setSelectedIds((prev) =>
      prev.includes(publicId)
        ? prev.filter((id) => id !== publicId)
        : [...prev, publicId]
    );
  };

  const handleDownload = () => {
    const toDownload = images.filter((img) => selectedIds.includes(img.public_id));

    // fl_attachment makes Cloudinary send the file as a download, so the
    // browser saves it instead of opening a tab (which popup blockers stop).
    // Spaced out because browsers drop rapid back-to-back downloads.
    toDownload.forEach((img, i) => {
      setTimeout(() => {
        const link = document.createElement("a");
        link.href = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/fl_attachment/v${img.version}/${img.public_id}.${img.format}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }, i * 400);
    });
  };

  const allSelected = images.length > 0 && selectedIds.length === images.length;
  const toggleAll = () =>
    setSelectedIds(allSelected ? [] : images.map((img) => img.public_id));

  return (
    <div className="pt-12 pb-20 px-4 text-[#F5F5F5]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <Rise className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-[#6E0B12] pb-6">
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">
              {season} Season
            </h1>
            <p className="text-[#BFC3C7] mt-2 font-medium">Select images to save them to your device</p>
          </div>

          {/* Download Button - Matches NavBar Button Style */}
          <div className="mt-6 md:mt-0 flex flex-wrap items-center justify-center gap-4">
            <span className="text-[#BFC3C7] font-bold" aria-live="polite">
              {selectedIds.length} Selected
            </span>
            {images.length > 0 && (
              <button
                type="button"
                onClick={toggleAll}
                className="px-5 py-3 rounded-full font-bold border-2 border-[#BFC3C7] hover:border-white transition"
              >
                {allSelected ? "Clear" : "Select all"}
              </button>
            )}
            <button
              type="button"
              onClick={handleDownload}
              disabled={selectedIds.length === 0}
              className={`px-6 py-3 rounded-full font-bold transition ${
                selectedIds.length > 0 
                ? "bg-[#B5121B] text-white hover:bg-[#6E0B12] cursor-pointer" 
                : "bg-[#1c1c1c] text-[#6b6b6b] border border-[#2a2a2a] cursor-not-allowed"
              }`}
            >
              Download Selected
            </button>
          </div>
        </Rise>

        {loading ? (
          <div
            role="status"
            aria-label={`Loading ${season} gallery`}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-72 border-2 border-[#2a2a2a]" />
            ))}
          </div>
        ) : error ? (
          <Rise className="text-center py-20 bg-[#141414] rounded-xl border border-dashed border-[#6E0B12]">
            <p className="text-[#BFC3C7] font-semibold text-lg">{error}</p>
          </Rise>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((img) => {
              const isSelected = selectedIds.includes(img.public_id);
              return (
                <button
                  type="button"
                  key={img.public_id}
                  onClick={() => toggleSelect(img.public_id)}
                  aria-pressed={isSelected}
                  className={`group relative block w-full p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white bg-[#141414] rounded-xl overflow-hidden shadow-lg border-2 transition-all duration-300 cursor-pointer ${
                    isSelected ? "border-[#B5121B]" : "border-[#2a2a2a]"
                  }`}
                >
                  <GalleryImage
                    src={`https://res.cloudinary.com/${CLOUD_NAME}/image/upload/c_fill,w_600,h_600,g_auto,f_auto,q_auto/v${img.version}/${img.public_id}.${img.format}`}
                    alt={`${season} season photo`}
                    loading="lazy"
                    className={`w-full h-72 object-cover transition-opacity duration-300 ${
                      isSelected ? "opacity-100" : "opacity-80 group-hover:opacity-100"
                    }`}
                  />
                  
                  {/* Selection Overlay */}
                  <div className={`absolute top-3 right-3 h-6 w-6 rounded-full border-2 border-white flex items-center justify-center transition-colors ${
                    isSelected ? "bg-[#B5121B]" : "bg-black/40"
                  }`}>
                    {isSelected && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>

                  <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#B5121B] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}