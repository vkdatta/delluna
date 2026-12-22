export const name="pentagon-bold";
export const id="dl_fd09de2d38334e38ab49";
export const url=new URL("../icons/shapes/basic-shapes/pentagon/pentagon-bold.svg?v=1055cf4c05da0eb40e420ede6a564d6f727d8338e2a29daa980af4237b91cb6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
