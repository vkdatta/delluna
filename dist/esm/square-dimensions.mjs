export const name="square-dimensions";
export const id="dl_fb75ab4ee9d042029282";
export const url=new URL("../icons/shapes/basic-shapes/square-dimensions/square-dimensions.svg?v=ea7e5a11fcc62a0e307f43a4623e314730aaf6cabf3f0104b8fd735e79a50e38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
