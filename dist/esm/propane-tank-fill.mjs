export const name="propane-tank-fill";
export const id="dl_00ae1f93787c59888ae7";
export const url=new URL("../icons/smart-home/climate-hvac/propane-tank/propane-tank-fill.svg?v=2371360ecd623213e1da7717fc603f81fa56780a26be6c52c8c8ab5374eb7ab2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
