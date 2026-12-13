export const name="arrow-fat-line-down-thin";
export const id="dl_f0ec3d00ca34484bb7f6";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-down/arrow-fat-line-down-thin.svg?v=77881aea4cf1e5ec02da23780def4875f6e4ff2d6b1d6dd377cff21900e06dde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
