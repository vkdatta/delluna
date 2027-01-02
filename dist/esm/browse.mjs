export const name="browse";
export const id="dl_d1edadb2386563d169d7";
export const url=new URL("../icons/ui/windows-tabs/browse/browse.svg?v=03d13446ed64a05178cb07bbc309bf9251fdf22f3c742338e683ce6e8ae13293",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
