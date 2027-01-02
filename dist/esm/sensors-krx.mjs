export const name="sensors-krx";
export const id="dl_5d0a4b1d343f57bf4bbb";
export const url=new URL("../icons/smart-home/sensors-detectors/sensors-krx/sensors-krx.svg?v=22931c4da0be985f7512ccd57df80f30b9ca9bf0bb350b9941842da4c8197332",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
