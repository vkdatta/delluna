export const name="caret-line-up-thin";
export const id="dl_847a4a56b09f4552a6d9";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-up/caret-line-up-thin.svg?v=47e138bbe8d73236eba54271f6408e4c0cc1c9a6b385f40995ed96ee732c5e75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
