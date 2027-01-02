export const name="view-carousel-fill";
export const id="dl_4d2fd8ee3d37af106c64";
export const url=new URL("../icons/ui/layout-panels/view-carousel/view-carousel-fill.svg?v=7e0e649ec5b2c7a8561a282515d997e86619d794c3ade8e294289250b7e6117f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
