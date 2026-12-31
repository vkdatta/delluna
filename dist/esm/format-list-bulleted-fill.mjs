export const name="format-list-bulleted-fill";
export const id="dl_ceb58a60651111b818d8";
export const url=new URL("../icons/text-editing/lists/format-list-bulleted/format-list-bulleted-fill.svg?v=26d772422afbfff49b9eac5b2026d693cba1c886ddb856125ce45e2046a0f52c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
