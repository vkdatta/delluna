export const name="format-paint";
export const id="dl_2d3a6d1dc0b654b93a39";
export const url=new URL("../icons/text-editing/formatting/format-paint/format-paint.svg?v=077cf0281ce055cf77327354276be81321765c872533a4c0e77345c987118cbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
