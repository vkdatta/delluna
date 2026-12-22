export const name="g-mobiledata-fill";
export const id="dl_a230af6f19e3c4256b1d";
export const url=new URL("../icons/mobile/cellular-signal/g-mobiledata/g-mobiledata-fill.svg?v=6a39bdf6f93e68ffe43f6fd6b7aa5cb507e32ec39d2aae835ad80bc1c46e15a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
