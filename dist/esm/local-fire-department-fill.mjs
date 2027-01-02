export const name="local-fire-department-fill";
export const id="dl_5d368af63f7883533397";
export const url=new URL("../icons/nature/space-landscape-fire/local-fire-department/local-fire-department-fill.svg?v=71f55d69565506d2d454489a5adc81f75f47b7b3f1655362562141118a4287b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
