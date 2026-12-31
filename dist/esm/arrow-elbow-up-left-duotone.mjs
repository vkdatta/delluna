export const name="arrow-elbow-up-left-duotone";
export const id="dl_35df16d18cf74764ac1a";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-left/arrow-elbow-up-left-duotone.svg?v=9f47eafa1aa570727f2bbaa39d9bb1cf2be504e9929c1a9ebd06d33bc7e2a620",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
