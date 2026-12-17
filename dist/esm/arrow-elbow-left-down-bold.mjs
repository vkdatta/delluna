export const name="arrow-elbow-left-down-bold";
export const id="dl_5684e0f5c0524fd0b2b8";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left-down/arrow-elbow-left-down-bold.svg?v=fdd5d8bcf0dabbce27ed462bd8ec43772073709f0e218fb3df319692ad131e04",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
