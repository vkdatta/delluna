export const name="partner-heart-fill";
export const id="dl_600b5fadf6b4b922f75d";
export const url=new URL("../icons/symbols/ratings-favorites/partner-heart/partner-heart-fill.svg?v=a9026d1280782cd3d61a00bbd462e2d934cd489c70fb37bc84072d4efeee09d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
