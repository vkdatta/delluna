export const name="stacks-fill";
export const id="dl_8180f1cc2f29ab2e0431";
export const url=new URL("../icons/ui/layout-panels/stacks/stacks-fill.svg?v=6fc2a5653aa9fc8f07cd884437d325be8727281e3b6f12eea47ddb5f1338c9df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
