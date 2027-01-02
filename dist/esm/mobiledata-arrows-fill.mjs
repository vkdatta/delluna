export const name="mobiledata-arrows-fill";
export const id="dl_f9713ea839c65672fb31";
export const url=new URL("../icons/mobile/cellular-signal/mobiledata-arrows/mobiledata-arrows-fill.svg?v=e82a9c0c017c1dce0b19af89158c27fbb44399f7998cfa6e3b9cc2cbb2d10730",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
