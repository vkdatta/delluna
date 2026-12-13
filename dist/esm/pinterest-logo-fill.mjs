export const name="pinterest-logo-fill";
export const id="dl_74219866458345229d79";
export const url=new URL("../icons/brands/logos/pinterest-logo/pinterest-logo-fill.svg?v=d5f510bf75525ba9e187fa8812d5e748ac96c1c280e85e26ae27fefb26a9d8d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
