export const name="letter-circle-p";
export const id="dl_65a31c3abf4346b9b206";
export const url=new URL("../icons/text-editing/headings-fonts/letter-circle-p/letter-circle-p.svg?v=f8d3744c06efdb3f10441fde317bd501466410e219c27b77b115fc74b173a8f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
