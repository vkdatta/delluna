export const name="leap";
export const id="dl_8f4a34ba16d90911ce34";
export const url=new URL("../icons/icons/others/leap/leap/leap.svg?v=e13c7e7b6711bd36d28bafcc62c214929f83aa210e1e7aea6cb5c1fdf4c46997",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
