export const name="whatshot";
export const id="dl_ef2976caff5cfe2d901e";
export const url=new URL("../icons/nature/space-landscape-fire/whatshot/whatshot.svg?v=e51df2399e1a96dc7808c2b12ad80de5d53ff31358a47e26bd7876ce93a44dcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
