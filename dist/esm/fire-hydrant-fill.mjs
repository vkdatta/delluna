export const name="fire-hydrant-fill";
export const id="dl_8852337d02dcd4cc8d73";
export const url=new URL("../icons/nature/space-landscape-fire/fire-hydrant/fire-hydrant-fill.svg?v=c7e464eb58f0a003d65a2e85d86c71829c82e45420ca2021de307eaf7f6e920b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
