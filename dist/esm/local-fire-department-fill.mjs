export const name="local-fire-department-fill";
export const id="dl_5d368af63f7883533397";
export const url=new URL("../icons/nature/space-landscape-fire/local-fire-department/local-fire-department-fill.svg?v=b85e54a69e22b6af15e8bef60a60dd49a6885e6d977e2615fe420bfe36ea0411",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
