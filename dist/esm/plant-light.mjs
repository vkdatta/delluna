export const name="plant-light";
export const id="dl_d3822927675e498d9176";
export const url=new URL("../icons/nature/plants-trees/plant/plant-light.svg?v=f985b2789f1aec67e71a4b0bcb256a58615e6a69f57217076c4c78f48a6be37a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
