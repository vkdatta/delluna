export const name="arrow-big-right-duotone";
export const id="dl_5c065d730d3544b4b483";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right/arrow-big-right-duotone.svg?v=7febaf86b38eb5999d9b190f9c9b55ed2618f2aa91b5f85095b004558feee570",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
