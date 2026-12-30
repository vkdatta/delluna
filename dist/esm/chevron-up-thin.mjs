export const name="chevron-up-thin";
export const id="dl_da96bff5ab7641b081ae";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-up/chevron-up-thin.svg?v=6a72f6cd96308fe8225b40de5bb5192fd1296e001824dd7c9f9bcf19b66903c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
