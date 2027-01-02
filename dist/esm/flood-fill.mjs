export const name="flood-fill";
export const id="dl_1bfb0a9ae411a431fc20";
export const url=new URL("../icons/nature/weather/flood/flood-fill.svg?v=a375bc68e96f1e20bdf75e5512c049413ff5e253c828a43d03de48f95f7d6d41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
