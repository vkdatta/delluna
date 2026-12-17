export const name="dataset-fill";
export const id="dl_ed0d69a0f67aa9a32e60";
export const url=new URL("../icons/development/code/dataset/dataset-fill.svg?v=25e11eb5198a7da6dd2479e8e755583f17b825b8842acfb9ce39d96ad06aacae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
