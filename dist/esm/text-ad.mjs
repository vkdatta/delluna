export const name="text-ad";
export const id="dl_217082a5ed30d61e10b8";
export const url=new URL("../icons/text-editing/headings-fonts/text-ad/text-ad.svg?v=4d338e2f6042764adf9c20362b8e1b774bc85e13a5ee000cd8dd7a6fed711a20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
