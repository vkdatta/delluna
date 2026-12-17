export const name="phone-call-fill";
export const id="dl_407488d3406748e09b99";
export const url=new URL("../icons/communication/calls-contacts/phone-call/phone-call-fill.svg?v=6d67e611de99d8a33ba45f5d2a9e56d4123dcb9395020998a3b7250d3a08e36a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
