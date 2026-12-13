export const name="flow-arrow-duotone";
export const id="dl_fd6cec0295cf4c358f2a";
export const url=new URL("../icons/arrows/straight/flow-arrow/flow-arrow-duotone.svg?v=f7f4cb610ec83716493feec56c1b92aa97578d6b8d00852de6bac1412c5616dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
