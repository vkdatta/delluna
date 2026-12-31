export const name="arrow-elbow-left-up-fill";
export const id="dl_89d5ff13ce164340a6a5";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-up/arrow-elbow-left-up-fill.svg?v=49b74f94dbf84043a5b165d024a01c4df7babaa2f39395e45595177911c57df0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
