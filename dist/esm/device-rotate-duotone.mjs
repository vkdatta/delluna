export const name="device-rotate-duotone";
export const id="dl_2f2a8c502dcf4075834e";
export const url=new URL("../icons/arrows/swap-sync/device-rotate/device-rotate-duotone.svg?v=a56e4e4821a41a751fa55f58a13fa12bcbfb18177f123376641c972e8525001b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
