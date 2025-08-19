export default function SearchBar({value,onChange,placeholder='Search files...'}){
  return (<input value={value} onChange={(e)=>onChange(e.target.value)} placeholder={placeholder}
    className="w-full md:w-80 px-3 py-2 border rounded-lg focus:outline-none focus:ring"/>);
}