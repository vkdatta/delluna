export const name="ring-volume-fill";
export const id="dl_a107798eee816c708bc1";
export const url=new URL("../icons/communication/calls-contacts/ring-volume/ring-volume-fill.svg?v=d309220c488dd60d7404db571febf0a8f5dda16ce456135d6c80ea98e7e6fbb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
