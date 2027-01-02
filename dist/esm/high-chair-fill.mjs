export const name="high-chair-fill";
export const id="dl_6a84286776c177dfa71d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/high-chair/high-chair-fill.svg?v=40b2631e682febf9f6d1c82a7aeb782db921cdb3f39b2692b3ed24d1415c5e2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
