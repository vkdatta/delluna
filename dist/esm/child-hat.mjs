export const name="child-hat";
export const id="dl_b0d4df085870af07c78e";
export const url=new URL("../icons/people/body-demographics/child-hat/child-hat.svg?v=3f5c6b0a36cf4df05caf9790938ca9f803283c9feb74b015b7c7eacfc0d0e954",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
