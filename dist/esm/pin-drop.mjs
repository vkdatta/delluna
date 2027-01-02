export const name="pin-drop";
export const id="dl_d8889172357365b4fd77";
export const url=new URL("../icons/maps-places/locations-pins/pin-drop/pin-drop.svg?v=a233542e81a9bf65c8023d40dd27fdfda6eb7760c24aab741259420b5b816e07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
