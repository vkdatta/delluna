export const name="chevron-line-up-thin";
export const id="dl_060e0c7893c9422093e9";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-up/chevron-line-up-thin.svg?v=a6875f4f58807d28eefb0185e75b3be762985b57f6aefb3c12d8f023d1e572c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
