export const name="rows-plus-top-thin";
export const id="dl_4fef5ccaed5b4486b84c";
export const url=new URL("../icons/text-editing/tables/rows-plus-top/rows-plus-top-thin.svg?v=ec47524d2584f494e5b30e72cd5a6870965957d55c31fbd758c9af438bb14025",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
