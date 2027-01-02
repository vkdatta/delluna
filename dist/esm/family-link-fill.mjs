export const name="family-link-fill";
export const id="dl_fc8bb45f6b5cd6679db7";
export const url=new URL("../icons/people/groups-community/family-link/family-link-fill.svg?v=f7b689c63e8b1dc8351a51d9a41d313f7c75e5c4950bcbfe6b1df59a7139aa0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
