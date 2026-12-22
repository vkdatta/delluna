export const name="identification-card-bold";
export const id="dl_b67e299d2e0447dfbd40";
export const url=new URL("../icons/people/users-accounts/identification-card/identification-card-bold.svg?v=48da4bc28ef11aa0b5ce3c0e95770d0ba84591e7b839be177061336b6bf4eec8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
