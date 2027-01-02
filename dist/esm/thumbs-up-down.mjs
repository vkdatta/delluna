export const name="thumbs-up-down";
export const id="dl_4516d714c96f2f9c29b3";
export const url=new URL("../icons/people/hands-gestures/thumbs-up-down/thumbs-up-down.svg?v=e00b078b9dec8fd82f12ce1329460c7364e02ad9154d59ee25053685f7947379",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
