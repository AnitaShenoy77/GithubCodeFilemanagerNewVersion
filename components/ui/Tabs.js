export default function Tabs({tabs, active, onChange}){
  return (<div className="inline-flex rounded-lg bg-gray-100 p-1">
    {tabs.map(t=>(<button key={t.value} onClick={()=>onChange(t.value)}
      className={`px-3 py-1 text-sm rounded-md ${active===t.value?'bg-white shadow':''}`}>{t.label}</button>))}
  </div>);
}