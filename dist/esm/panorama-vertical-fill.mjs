export const name="panorama-vertical-fill";
export const id="dl_381c56bb010877a18a5d";
export const url=new URL("../icons/media/images-gallery/panorama-vertical/panorama-vertical-fill.svg?v=b7d3de826dce81c08295ec1a0ac79fd729378dea66267d07ea68f62157b406d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
