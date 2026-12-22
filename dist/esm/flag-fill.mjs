export const name="flag-fill";
export const id="dl_07fc8313c68d47459eb7";
export const url=new URL("../icons/symbols/flags-signs/flag/flag-fill.svg?v=fe8b8db7361da173e7c053c6854dafffe9f638d919e2b703e68b5bdf7accc66c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
