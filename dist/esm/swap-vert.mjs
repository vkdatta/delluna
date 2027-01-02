export const name="swap-vert";
export const id="dl_d0da2ad454b9d5f0c10c";
export const url=new URL("../icons/arrows/swap-sync/swap-vert/swap-vert.svg?v=a59f5254d1daae655cbd05b6c6078e9f6c013167214855aea5325c4720970686",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
