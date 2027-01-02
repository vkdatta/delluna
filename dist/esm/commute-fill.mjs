export const name="commute-fill";
export const id="dl_ceabb3946f096ea0bcb9";
export const url=new URL("../icons/transport/public-transit/commute/commute-fill.svg?v=7b7bdf76fd01c4e0d7288b3b13d361c62b4d39c54f513f41d514e05b76d655ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
