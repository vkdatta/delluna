export const name="arrow-elbow-down-left-fill";
export const id="dl_0688c30a3db44b74a252";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-left/arrow-elbow-down-left-fill.svg?v=acc021d5894e13ceb128f11dffdd52ede0030eb5d5f518d03a5dffee096031ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
