export const name="av1-fill";
export const id="dl_fd8e0b13f1014153d4b0";
export const url=new URL("../icons/development/code/av1/av1-fill.svg?v=ca9dd5370087c5e235e379cc6fbe1d78a8c0ec15b4efee7eb3c7b953899ff6d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
