export const name="arrow-down";
export const id="dl_bff643a35e084641bc2a";
export const url=new URL("../icons/arrows/straight/arrow-down/arrow-down.svg?v=cc6416ae83e20660f14b11f5525c6d05ee679c3f26cee41b696cb37aa905d4f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
