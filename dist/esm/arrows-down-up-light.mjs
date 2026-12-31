export const name="arrows-down-up-light";
export const id="dl_d5c7a0141fa44b44949c";
export const url=new URL("../icons/arrows/swap-sync/arrows-down-up/arrows-down-up-light.svg?v=4c7a0a0275e0ef13935264daf4a644f3f9965436c7b395e9a7ad4e0dcaff612d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
