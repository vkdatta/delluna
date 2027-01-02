export const name="transportation";
export const id="dl_b47acd1ffe31f55cc9ae";
export const url=new URL("../icons/transport/cars-road/transportation/transportation.svg?v=2fe5ca48c0d96c62fbf4ecca35abaecc1a8d667702441c9788411a3006a69757",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
