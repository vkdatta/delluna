export const name="arrow-elbow-left-up-bold";
export const id="dl_c144124b9e9d48fdad58";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left-up/arrow-elbow-left-up-bold.svg?v=3fd06521abf092d62c65f4e9ae2906b250472fc86bef4c7b8a9b7ec79b23c5f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
