export const name="deepseek";
export const id="dl_7911cc527af8ee7c7dd1";
export const url=new URL("../icons/brands/logos/deepseek/deepseek.svg?v=f6599f38e27f0a77ea1c5535281eab70c594af6dec75789e493ab0cc27d9d099",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
