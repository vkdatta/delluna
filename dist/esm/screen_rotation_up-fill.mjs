export const name="screen_rotation_up-fill";
export const id="dl_ee308d995ff09ffc5125";
export const url=new URL("../icons/mobile/screen-display/screen_rotation_up/screen_rotation_up-fill.svg?v=b15b638c0b35c90b93f14e54087c67a4105a1f315207596cfb334046f1242c94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
