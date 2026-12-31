export const name="chevrons-down-light";
export const id="dl_f6dc235ab8e346f78379";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down/chevrons-down-light.svg?v=2003bd9c1a18205d41d242a7dc1f742ed220015c5d4fda28657d68c74417de76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
