export const name="brick-wall-shield";
export const id="dl_68ffe1d471634b47a1b7";
export const url=new URL("../icons/maps-places/buildings/brick-wall-shield/brick-wall-shield.svg?v=e3f582d571d429df7821eb5c7e065582cfca092e7fef53e4a10ca4ad6f929822",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
