import { frameColours, accentColours } from "@/lib/catalogue";
export function ColourOptions({ frameOnly = false }: { frameOnly?: boolean }) {
 return <div className="my-3 space-y-2 text-xs" aria-label="Bicycle colour options">
 <p className="font-semibold">{frameOnly ? "Frame colour" : "Base frame"}</p>
 <div className="flex flex-wrap gap-3">{frameColours.map(c=><span key={c.name} className="inline-flex items-center gap-1"><span aria-hidden="true" className="size-5 rounded-sm border border-gray-400" style={{backgroundColor:c.hex}}/>{c.name}</span>)}</div>
 {frameOnly ? <p>Available in Charcoal Black or Arctic White only.</p> : <>
 <p className="font-semibold">Colour blocks</p>
 <div className="grid max-w-72 grid-cols-6 gap-1.5">{accentColours.map(c=><div key={c.name} title={c.name} className="min-w-0"><span aria-hidden="true" className="block h-5 rounded-sm border border-gray-400" style={{backgroundColor:c.hex}}/><span className="block break-words text-[10px]">{c.name}</span></div>)}</div>
 <p>Colours shown are references — any colour is possible.</p></>}
 </div>;
}
