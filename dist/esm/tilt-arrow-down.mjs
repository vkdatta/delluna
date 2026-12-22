export const name="tilt-arrow-down";
export const id="dl_d077e6909caefc4ad7f4";
export const url=new URL("../icons/arrows/straight/tilt-arrow-down/tilt-arrow-down.svg?v=4a7f38cbdae7f4904a4eb78f97d7abbc86d1ec748282d6e035486b460fa94c01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
