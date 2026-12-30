export const name="chevron-right-thin";
export const id="dl_07df7493e146449badbe";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-right/chevron-right-thin.svg?v=4595b9825ac757a97bb9de4e7550b42199de9d7f2c8a03648a59087255a1874b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
