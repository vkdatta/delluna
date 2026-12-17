export const name="octagon-x";
export const id="dl_970e7561ec024b5faac7";
export const url=new URL("../icons/shapes/basic-shapes/octagon-x/octagon-x.svg?v=3e9a727109737edc479d0cf4985f10ea2428f7fd0f1883d00e4ad25b6b4027ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
