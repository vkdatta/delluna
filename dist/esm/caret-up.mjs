export const name="caret-up";
export const id="dl_19d84e9ae342473d9b1c";
export const url=new URL("../icons/arrows/chevrons-carets/caret-up/caret-up.svg?v=bccc26004e73e5de783ac6dde607e3671e776261d81972ccdbd296b4aca21ca9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
