export const name="fire-extinguisher-fill";
export const id="dl_4515b7b2bfcb40a3adce";
export const url=new URL("../icons/nature/space-landscape-fire/fire-extinguisher/fire-extinguisher-fill.svg?v=5a2795aab397320f642527ae5f8ed287e89f53d3ab1e8e5536fa806652f3aa5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
