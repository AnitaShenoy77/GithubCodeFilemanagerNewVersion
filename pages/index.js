import { useCallback, useMemo, useState } from "react";
import JSZip from "jszip";
import Tabs from "../components/ui/Tabs";
import SearchBar from "../components/SearchBar";
import FileCards from "../components/FileCards";
import { categorizeFile, shortSummary } from "../utils/categorize";

export default function Home(){
  const [activeTab, setActiveTab] = useState('cards');
  const [files, setFiles] = useState([]);
  const [filters, setFilters] = useState([]);
  const [search, setSearch] = useState("");

  const onDrop = useCallback(async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);
    const entries = [];

    async function processFile(path, fileObj){
      const name = path.split('/').pop();
      const category = categorizeFile(path);
      const summary = shortSummary(path);
      const isText = /\.(html|css|js|jsx|ts|tsx|py|java|rb|go|yaml|yml|sql|prisma|json|md)$/i.test(name);
      let content = null;
      let codePreview = null;
      let previewUrl = null;

      if (isText) {
        content = await fileObj.async('string');
        if (category !== 'ui') {
          codePreview = content.slice(0, 2000);
        }
        if (name.toLowerCase().endsWith('.html')) {
          const blob = new Blob([content], { type: 'text/html' });
          previewUrl = URL.createObjectURL(blob);
        }
      }

      entries.push({ path, name, category, summary, codePreview, previewUrl });
    }

    const promises = [];
    zip.forEach((relativePath, file) => {
      if (!file.dir) {
        promises.push(processFile(relativePath, file));
      }
    });
    await Promise.all(promises);
    entries.sort((a,b)=> a.path.localeCompare(b.path));
    setFiles(entries);
  }, []);

  const handleFileInput = async (e)=>{
    const f = e.target.files?.[0];
    if (f) await onDrop(f);
  };

  const filesByCategory = useMemo(()=>{
    const groups = {};
    for (const f of files) {
      groups[f.category] = groups[f.category] || [];
      groups[f.category].push(f);
    }
    return groups;
  }, [files]);

  const treeItems = useMemo(()=> files.map(f=>({ path:f.path })), [files]);

  return (
    <main className="min-h-screen p-6 md:p-10 mx-auto max-w-6xl">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">📦 Visual File Map</h1>
        <p className="text-gray-600">Upload a project .zip and explore it in a human-friendly way.</p>
      </header>

      <section className="mb-6">
        <div
          className="rounded-xl border-2 border-dashed bg-white p-6 text-center"
          onDragOver={(e)=>{e.preventDefault();}}
          onDrop={(e)=>{e.preventDefault(); if (e.dataTransfer.files[0]) onDrop(e.dataTransfer.files[0]);}}
        >
          <p className="mb-2 font-medium">Drag & drop a .zip here</p>
          <p className="text-sm text-gray-500 mb-3">Or click to choose a file</p>
          <input type="file" accept=".zip" onChange={handleFileInput} className="mx-auto"/>
          <div className="text-xs text-gray-500 mt-2">GitHub import (OAuth) — coming soon</div>
        </div>
      </section>

      <section className="mb-4 flex items-center gap-3 justify-between flex-wrap">
        <Tabs
          tabs={[{value:'tree',label:'Tree View'},{value:'cards',label:'Tab / Card View'}]}
          active={activeTab}
          onChange={setActiveTab}
        />
        <SearchBar value={search} onChange={setSearch} />
      </section>

      {activeTab === 'cards' ? (
        <FileCards
          filesByCategory={filesByCategory}
          filters={filters}
          setFilters={setFilters}
          search={search}
        />
      ) : (
        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm space-y-1 font-mono">
            {treeItems
              .filter(it=> !search || it.path.toLowerCase().includes(search.toLowerCase()))
              .map((it,i)=>(<div key={i}>{it.path}</div>))}
          </div>
        </div>
      )}

      <section className="mt-8 text-sm text-gray-600 space-y-2">
        <p><strong>UI file thumbnails:</strong> We show an iframe preview for HTML files. For production, enable headless-browser screenshots (e.g., Puppeteer) on a backend if needed.</p>
        <p><strong>Insights:</strong> Non-UI files show a plain-English summary and a collapsed code peek.</p>
        <p><strong>Filters & Search:</strong> Use the chips at the top of the Card view and the search box to focus on what you need.</p>
      </section>
    </main>
  );
}
