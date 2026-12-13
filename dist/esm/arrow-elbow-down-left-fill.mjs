export const name="arrow-elbow-down-left-fill";
export const id="dl_0688c30a3db44b74a252";
export const url=new URL("../icons/arrows/straight/arrow-elbow-down-left/arrow-elbow-down-left-fill.svg?v=dd4e4450a05e3c6c6fdff62156e46058a0dd357fe18ad54e43dab41a830e2655",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
