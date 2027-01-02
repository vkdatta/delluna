export const name="border-horizontal";
export const id="dl_2aa8bb7f68f8b9dab22a";
export const url=new URL("../icons/text-editing/tables/border-horizontal/border-horizontal.svg?v=0a2e191070f48744068c33725b672f4b1a91c193a03460da70304a4c51542801",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
