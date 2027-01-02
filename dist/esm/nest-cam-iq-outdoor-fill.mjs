export const name="nest-cam-iq-outdoor-fill";
export const id="dl_70584ae32484f895c81e";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-iq-outdoor/nest-cam-iq-outdoor-fill.svg?v=b51a3834963c73cb0055d6e3e0651c8a2a060f2fccf3c119fccfe7504c43db02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
