export const name="infrared";
export const id="dl_7b507a7e072aee9cd01f";
export const url=new URL("../icons/mobile/connectivity/infrared/infrared.svg?v=6e622fec84735773d5eeacd6d18bc39694b83f4576f0206b11a8afe14439f833",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
