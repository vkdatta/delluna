export const name="arrows-split-bold";
export const id="dl_32a8dc1c8ec04139a4b8";
export const url=new URL("../icons/arrows/swap-sync/arrows-split/arrows-split-bold.svg?v=aede1aa4790a00e2e7c859ac48ae9cfb00a107cf9598da88ef23bd794b7adef3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
