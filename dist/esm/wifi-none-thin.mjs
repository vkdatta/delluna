export const name="wifi-none-thin";
export const id="dl_115dbee4e0275d63c152";
export const url=new URL("../icons/mobile/wifi/wifi-none/wifi-none-thin.svg?v=4ae17d21caf95c7073b5d307a6abde6b6cf1bad6db3cb59a6de1cf8b973c2e84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
