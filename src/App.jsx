import React, { useCallback, useMemo, useState } from "react"jk;
import DropZone from "./components/DropZone.jsx";
import Controls from "./components/Controls.jsx";
import ResultItem from "./components/ResultItem.jsx";
import { compressImageFile } from "./utils/compressImage.js";

export default function App() {
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [options, setOptions] = useState({
    quality: 0.8,
    maxWidth: 1920,
    maxHeight: 1080,
    format: "auto", // auto, image/jpeg, image/png, image/webp
  });

  const onFilesSelected = useCallback(
    (incoming) => {
      const unique = [];
      const existingNames = new Set(files.map((f) => f.name + ":" + f.size));
      for (const f of incoming) {
        const key = f.name + ":" + f.size;
        if (!existingNames.has(key)) unique.push(f);
      }
      setFiles((prev) => [...prev, ...unique]);
    },
    [files]
  );

  const clearAll = useCallback(() => {
    setFiles([]);
    setResults([]);
  }, []);

  const canProcess = useMemo(
    () => files.length > 0 && !isProcessing,
    [files.length, isProcessing]
  );

  const handleCompress = useCallback(async () => {
    if (!files.length) return;
    setIsProcessing(true);
    setResults([]);
    try {
      const tasks = files.map(async (file) => {
        const out = await compressImageFile(file, options);
        return {
          original: file,
          compressed: out.blob,
          url: out.url,
          width: out.width,
          height: out.height,
          type: out.type,
        };
      });
      const done = await Promise.all(tasks);
      setResults(done);
    } catch (err) {
      console.error(err);
      alert("Compression failed for one or more files.");
    } finally {
      setIsProcessing(false);
    }
  }, [files, options]);

  const handleDownloadAll = useCallback(async () => {
    // Simple sequential download; for many files, consider generating a zip
    for (const r of results) {
      const a = document.createElement("a");
      const ext =
        r.type === "image/jpeg"
          ? "jpg"
          : r.type === "image/png"
          ? "png"
          : r.type === "image/webp"
          ? "webp"
          : "img";
      a.href = r.url;
      a.download =
        r.original.name.replace(/\.[^.]+$/, "") + `-compressed.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }, [results]);

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Image Compressor</h1>
        <p>Compress and resize images in your browser. No upload needed.</p>
      </header>

      <section>
        <DropZone onFilesSelected={onFilesSelected} />
        {files.length > 0 && (
          <div className="file-count-row">
            <span>{files.length} file(s) selected</span>
            <button
              className="link-btn"
              onClick={clearAll}
              disabled={isProcessing}
            >
              Clear
            </button>
          </div>
        )}
      </section>

      <section>
        <Controls
          options={options}
          onChange={setOptions}
          disabled={isProcessing}
        />
        <div className="actions">
          <button onClick={handleCompress} disabled={!canProcess}>
            Compress
          </button>
          <button onClick={handleDownloadAll} disabled={results.length === 0}>
            Download All
          </button>
        </div>
      </section>

      {results.length > 0 && (
        <section className="results">
          <h2>Results</h2>
          <div className="results-grid">
            {results.map((r, idx) => (
              <ResultItem key={idx} result={r} />
            ))}
          </div>
        </section>
      )}

      {isProcessing && <div className="processing">Compressing images...</div>}

      <footer className="app-footer">
        <span>
          Runs fully in-browser using canvas. Your images never leave your
          device.
        </span>
      </footer>
    </div>
  );
}
