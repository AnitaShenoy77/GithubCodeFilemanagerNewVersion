import { ExternalLink } from "lucide-react";

export default function FileCards({ filesByCategory, filters, setFilters, search }){
  const categories = [
    {key:'ui', label:'UI'},
    {key:'frontend', label:'Frontend'},
    {key:'backend', label:'Backend'},
    {key:'api', label:'API/Services'},
    {key:'database', label:'Database/Models'},
    {key:'config', label:'Config/Build'},
    {key:'assets', label:'Other Assets'},
    {key:'other', label:'Other'}
  ];

  const passes = (f)=>{
    const inFilter = !filters.length || filters.includes(f.category);
    const inSearch = !search || f.path.toLowerCase().includes(search.toLowerCase());
    return inFilter && inSearch;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {categories.map(c=>(
          <button key={c.key} onClick={()=> setFilters(prev => prev.includes(c.key) ? prev.filter(x=>x!==c.key): [...prev, c.key])}
            className={`px-3 py-1 rounded ${filters.includes(c.key)?'bg-indigo-200':'bg-gray-100'}`}>{c.label}</button>
        ))}
        <button className="px-3 py-1 rounded bg-purple-200" onClick={()=>setFilters([])}>All</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map(c=>{
          const files = (filesByCategory[c.key]||[]).filter(passes);
          if (!files.length) return null;
          return (
            <div key={c.key} className="rounded-xl border bg-white p-4">
              <h3 className="font-semibold mb-3">{c.label} Files</h3>
              <ul className="space-y-3">
                {files.map(f=>(
                  <li key={f.path} className="border rounded-lg p-3">
                    {f.category==='ui' ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="font-medium">{f.name}</div>
                          {f.previewUrl && (
                            <a href={f.previewUrl} target="_blank" rel="noopener noreferrer" title="Open in new tab">
                              <ExternalLink className="w-4 h-4"/>
                            </a>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mb-2">{f.summary || 'UI page'}</p>
                        <div className="w-full h-28 border rounded overflow-hidden bg-gray-50 flex items-center justify-center">
                          {f.previewUrl
                            ? <iframe src={f.previewUrl} className="w-full h-full" title={f.name}/>
                            : <img src="/placeholders/ui-page.png" alt="UI placeholder" className="w-full h-full object-cover" />}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="font-medium">{f.name}</div>
                          <span className="text-xs px-2 py-0.5 rounded bg-gray-100">{c.label}</span>
                        </div>
                        <p className="text-xs text-gray-500">{f.summary}</p>
                        <details className="mt-2">
                          <summary className="cursor-pointer text-sm text-indigo-600">Peek code</summary>
                          <pre className="code text-xs mt-2 overflow-auto max-h-40 bg-gray-50 p-2 rounded">{f.codePreview || '(binary/large file omitted)'}</pre>
                        </details>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  );
}
