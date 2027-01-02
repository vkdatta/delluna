export const name="view-stream-fill";
export const id="dl_7bb615015c7e5d74a278";
export const url=new URL("../icons/ui/layout-panels/view-stream/view-stream-fill.svg?v=6792c4206c7d669ff5df64ba4e754dad9d87857f4fe2c56e11c54f7107a01937",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
