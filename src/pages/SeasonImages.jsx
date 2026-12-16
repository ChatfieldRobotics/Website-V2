import { useEffect, useRef, useState } from "react";
import { downloadZip } from "client-zip";
import { Rise, Skeleton } from "../components/motion";

const BASE = "https://res.cloudinary.com/dfe5w9fih/image";
const GRID = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5";

function photoUrl(photo, transform = "") {
  const id = photo.public_id.split("/").map(encodeURIComponent).join("/");
  return `${BASE}/upload/${transform}v${photo.version}/${id}.${photo.format}`;
}

function GalleryImage({ photo, label, preview = false }) {
  const [status, setStatus] = useState("loading");
  const transform = preview
    ? "c_limit,w_2048,h_2048,f_auto,q_auto/"
    : "c_fill,w_600,h_600,g_auto,f_auto,q_auto/";

  if (status === "error") {
    return (
      <button
        className="relative z-10 site-btn site-btn--line"
        aria-label={`Retry ${label}`}
        onClick={() => setStatus("loading")}
      >
        Retry
      </button>
    );
  }

  return (
    <>
      {status === "loading" && <Skeleton className="absolute inset-0" />}
      <img
        src={photoUrl(photo, transform)}
        alt={label}
        loading={preview ? "eager" : "lazy"}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={`absolute inset-0 w-full h-full transition-opacity ${preview ? "object-contain" : "object-cover"} ${status === "loading" ? "opacity-0" : ""}`}
      />
    </>
  );
}

function PhotoPreview({ photo, label, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onClose={close}
      className="m-auto w-screen h-dvh max-w-none max-h-none bg-black/95 text-white"
    >
      <div className="relative grid place-items-center w-full h-full">
        <GalleryImage photo={photo} label={label} preview />
        <button
          className="absolute right-4 top-4 site-btn site-btn--line bg-black/80"
          onClick={() => dialog.current.close()}
        >
          Close
        </button>
      </div>
    </dialog>
  );
}

// Fetch each original in turn. One archive avoids multiple browser download prompts.
async function savePhotos(photos, season, signal, onProgress) {
  async function original(photo, index) {
    const input = await fetch(photoUrl(photo), { signal });
    if (!input.ok) throw new Error("Photo unavailable");
    const name = `${season}-${index + 1}-${photo.public_id.split("/").pop()}.${photo.format}`;
    return { name, input };
  }

  async function* files() {
    for (const [i, photo] of photos.entries()) {
      yield await original(photo, i);
      onProgress(i + 1);
    }
  }

  const file =
    photos.length === 1
      ? await original(photos[0], 0)
      : { name: `Resonance-${season}.zip`, input: downloadZip(files()) };
  const blob = await file.input.blob();
  if (signal.aborted) return;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

export default function SeasonImages({ season }) {
  const [images, setImages] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [selected, setSelected] = useState(new Set());
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(null);
  const [downloadError, setDownloadError] = useState(false);
  const download = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      setStatus("loading");
      try {
        const response = await fetch(`${BASE}/list/${season}.json`, { signal });
        if (!response.ok) throw new Error("Gallery unavailable");
        const { resources } = await response.json();
        if (!Array.isArray(resources)) throw new Error("Invalid gallery");
        if (signal.aborted) return;
        setImages(resources);
        setStatus(resources.length ? "ready" : "empty");
      } catch {
        if (!signal.aborted) setStatus("error");
      }
    }
    load();
    return () => {
      controller.abort();
      download.current?.abort();
    };
  }, [season, attempt]);

  const busy = progress !== null;
  const allSelected = images.length === selected.size;
  function select(next) {
    setDownloadError(false);
    setSelected(next);
  }

  function toggle(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    select(next);
  }

  async function handleDownload() {
    const controller = new AbortController();
    download.current = controller;
    setProgress(0);
    setDownloadError(false);
    try {
      const photos = images.filter((img) => selected.has(img.public_id));
      await savePhotos(photos, season, controller.signal, setProgress);
    } catch {
      if (!controller.signal.aborted) setDownloadError(true);
    } finally {
      setProgress(null);
    }
  }

  return (
    <section className="max-w-7xl mx-auto pt-10 pb-16 px-4">
      <Rise>
        <h1 className="page-title">{season} Season</h1>
        <p className="text-[#BFC3C7] mt-2 mb-4">Select images to save them to your device</p>
      </Rise>

      {status === "loading" && (
        <div role="status" aria-label={`Loading ${season} gallery`} className={GRID}>
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="h-72" />
          ))}
        </div>
      )}
      {(status === "error" || status === "empty") && (
        <div className="text-center py-16 rounded-xl bg-[#141414]">
          <p role="status">{status === "empty" ? "No photos yet." : "Unable to load photos."}</p>
          <button onClick={() => setAttempt(attempt + 1)} className="site-btn site-btn--line mt-4">
            Retry
          </button>
        </div>
      )}
      {status === "ready" && (
        <>
          <div className="sticky top-[var(--header-h)] z-20 bg-[#080808] py-3 mb-5 border-b border-[#6E0B12]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-bold sm:mr-auto" role="status">
                {busy ? `Downloading ${progress} / ${selected.size}` : `${selected.size} Selected`}
              </span>
              {busy ? (
                <button
                  className="site-btn site-btn--line"
                  onClick={() => download.current.abort()}
                >
                  Cancel
                </button>
              ) : (
                <>
                  <button
                    className="site-btn site-btn--line"
                    onClick={() =>
                      select(new Set(allSelected ? [] : images.map((img) => img.public_id)))
                    }
                  >
                    {allSelected ? "Clear" : "Select all"}
                  </button>
                  <button
                    disabled={!selected.size}
                    onClick={handleDownload}
                    className="site-btn site-btn--solid w-full sm:w-auto disabled:opacity-60"
                  >
                    {downloadError ? "Retry download" : "Download Selected"}
                    {selected.size > 1 && " (ZIP)"}
                  </button>
                </>
              )}
            </div>
            {downloadError && (
              <p role="alert" className="mt-2 text-[#ff5964]">
                Download failed.
              </p>
            )}
          </div>
          <div className={GRID}>
            {images.map((photo, i) => {
              const id = photo.public_id;
              const label = `${season} season photo ${i + 1}`;
              const checked = selected.has(id);
              return (
                <div
                  key={id}
                  className="relative grid place-items-center h-72 rounded-xl bg-[#141414] overflow-hidden"
                >
                  <GalleryImage photo={photo} label={label} />
                  <button
                    disabled={busy}
                    aria-label={`Select ${label}`}
                    aria-pressed={checked}
                    onClick={() => toggle(id)}
                    className={`absolute inset-0 scroll-mt-40 rounded-xl border-[3px] focus-visible:outline-offset-[-6px] ${checked ? "border-[#ff5964]" : "border-transparent hover:border-white/60"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-3 right-3 h-7 w-7 rounded-full border-2 border-white grid place-items-center font-bold ${checked ? "bg-[#B5121B]" : "bg-black/50"}`}
                    >
                      {checked && "✓"}
                    </span>
                  </button>
                  <button
                    onClick={() => setPreview({ photo, label })}
                    aria-label={`Preview ${label}`}
                    className="absolute bottom-3 right-3 scroll-mt-40 bg-black/80 hover:bg-black rounded-lg px-4 min-h-11 font-semibold"
                  >
                    Preview
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
      {preview && <PhotoPreview {...preview} close={() => setPreview(null)} />}
    </section>
  );
}
