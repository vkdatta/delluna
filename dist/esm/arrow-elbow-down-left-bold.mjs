export const name="arrow-elbow-down-left-bold";
export const id="dl_ab5c2e4d8a6248fcb2c2";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-left/arrow-elbow-down-left-bold.svg?v=5f944ebc86a61b859350d0a839db3516a8aa9078cae138142661c48e008b2a11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
