export const name="caret-line-down-fill";
export const id="dl_5b8613dc9c924cde88d5";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-down/caret-line-down-fill.svg?v=0b4e41852b3ab76574f0611bb34dac31347222cd32d8cfdb077fa5cfcb33e38b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
