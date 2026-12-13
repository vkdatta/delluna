export const name="arrow-left-from-line";
export const id="dl_47a639f672e04ed389b0";
export const url=new URL("../icons/arrows/straight/arrow-left-from-line/arrow-left-from-line.svg?v=75dc89f1aca9819789a51744c8dec3f3edc8da99c97cf6fab411198ca21d4c5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
