export const name="arrow-fat-line-left-bold";
export const id="dl_46247ad4da5545c6b97b";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-left/arrow-fat-line-left-bold.svg?v=de474edb8afbe386fff3fdaa64601a138fb77a7f4a1df4cb6a1306ecdb82c7eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
