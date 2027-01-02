export const name="open-jam-fill";
export const id="dl_94a9de75efdcd7ae4fd1";
export const url=new URL("../icons/misc/other/open-jam/open-jam-fill.svg?v=4a7d7dc42fabf8b057b6a906988ecf9e6dbea8c6e7d46a5148eed36fb87d8dbe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
