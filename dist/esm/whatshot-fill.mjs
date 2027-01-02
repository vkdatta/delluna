export const name="whatshot-fill";
export const id="dl_dcde4bfc39f6b2c3cc76";
export const url=new URL("../icons/nature/space-landscape-fire/whatshot/whatshot-fill.svg?v=5dbbf936ea63cb78887309c57eb86d10ca19e90836fc0cadc115a1a4d450b23c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
