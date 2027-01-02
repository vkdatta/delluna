export const name="uppercase";
export const id="dl_e6709b38f36451af6b79";
export const url=new URL("../icons/text-editing/headings-fonts/uppercase/uppercase.svg?v=1c06e0db50540b93b6e80a8eb74b324e0b72ac054b38632cd406add126e71b2d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
