export const name="nest-cam-wired-stand-fill";
export const id="dl_1e4e3bc9092b404abd9c";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-wired-stand/nest-cam-wired-stand-fill.svg?v=ad93823f927aaa0f24a3723d8ee251c45c3980379865ff55bbe2e0028db03009",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
