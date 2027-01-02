export const name="compass-calibration";
export const id="dl_6393c8d63bca6efff252";
export const url=new URL("../icons/maps-places/navigation-compass/compass-calibration/compass-calibration.svg?v=06df31615cd85996aca9edfa902b699831d237f205816b9dce73d0cdfa0500b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
