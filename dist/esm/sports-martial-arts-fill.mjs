export const name="sports-martial-arts-fill";
export const id="dl_4d2d08a63f7fc321b852";
export const url=new URL("../icons/health-medical/fitness-wellness/sports-martial-arts/sports-martial-arts-fill.svg?v=f84f7f44de5b299534d149e6a02810d6e1d85de54d6d6ebc9b0ff10154ae1ce6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
