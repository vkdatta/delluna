export const name="markdown-logo-fill";
export const id="dl_67eef089bdc24128964e";
export const url=new URL("../icons/brands/logos/markdown-logo/markdown-logo-fill.svg?v=236d7d4cb97b97cf8579313b79ef745a160cb88fd1dfbc89c024be8ee6a86df9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
