export const name="chevron-down-fill";
export const id="dl_22fcdd23aa644e49ba1e";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-down/chevron-down-fill.svg?v=3dd00bd0a26d2c24574dfcb7d0091ab8cab6dfc6dfd26c86430b9e0771aaff2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
