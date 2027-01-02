export const name="screenshot-region-fill";
export const id="dl_27a0b580d489f50d8477";
export const url=new URL("../icons/mobile/screen-display/screenshot-region/screenshot-region-fill.svg?v=64f3fd1984ba90d75670038873f0405b0ae7afb902e5acc3b6642aa7542b0de8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
