export const name="armchair-fill";
export const id="dl_84f677ca8d844f339efa";
export const url=new URL("../icons/smart-home/doors-windows-furniture/armchair/armchair-fill.svg?v=6574e020ec65dd629865953e6d49b9287e57a18e6e769d66ebfd4e78290c99f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
