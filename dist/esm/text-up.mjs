export const name="text-up";
export const id="dl_aadf5f28d788521afcb9";
export const url=new URL("../icons/text-editing/headings-fonts/text-up/text-up.svg?v=12677ee7a1b2c1ca277e4615021a936e3499d3e4eaaaf3fbd1a66245874eb235",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
