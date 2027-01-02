export const name="smart-outlet";
export const id="dl_83f5d895c54fa11df3d2";
export const url=new URL("../icons/smart-home/sensors-detectors/smart-outlet/smart-outlet.svg?v=afc689f8b3d8edfc51cd069f68e06c90898b1d93f2d9b33e169e745f41a6b080",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
