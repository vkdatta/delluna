export const name="magnification_small";
export const id="dl_2b0bd2eb4cb1a1188f73";
export const url=new URL("../icons/ui/search-filter-sort/magnification_small/magnification_small.svg?v=f630147f100f6c71b0c0e96fed1833facb7e4b61e125e526e780de8c56557c02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
