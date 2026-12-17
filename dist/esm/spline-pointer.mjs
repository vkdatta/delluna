export const name="spline-pointer";
export const id="dl_ae0a0e04c6674fdfa19a";
export const url=new URL("../icons/shapes/basic-shapes/spline-pointer/spline-pointer.svg?v=4be7e7daad3d889e72b4feab807b625a83eecd62120e5e664ae73924f0b95768",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
