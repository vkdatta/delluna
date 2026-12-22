export const name="octagon-fill";
export const id="dl_8acb6c3d4fa54970808f";
export const url=new URL("../icons/shapes/basic-shapes/octagon/octagon-fill.svg?v=ba27d4fad3be37836c645131f0be9c6fa3b4e8bddb33984adc7afb29ff0f5941",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
