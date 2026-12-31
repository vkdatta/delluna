export const name="call-split-fill";
export const id="dl_0d41fb27e9851f6c754e";
export const url=new URL("../icons/communication/calls-contacts/call-split/call-split-fill.svg?v=b83babd17bf0fbe2a0bd5e3330417fc0cc83ebaa632ada12f8dedb61802bdd5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
