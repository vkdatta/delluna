export const name="member-of-light";
export const id="dl_15b94929617548cbbfc4";
export const url=new URL("../icons/math/functions-calculus/member-of/member-of-light.svg?v=4e3b5290c7b25605bc163224f2b9f8617a28322066601a6bd0005569af2ff0fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
