export const name="widget-width";
export const id="dl_2d0dcd1730aaabbe3f8e";
export const url=new URL("../icons/mobile/apps/widget-width/widget-width.svg?v=c88e74218aebd877b28641724dfc75453ceeb5b8534823195a52bb2bddb2a626",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
