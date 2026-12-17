export const name="corner-left-up";
export const id="dl_266799d06628438ab3d4";
export const url=new URL("../icons/arrows/turns-curves/corner-left-up/corner-left-up.svg?v=7a5d8b08d69e1f55e899e7f70760d1ae01a812d34df72dec97b06b7d5c270c02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
