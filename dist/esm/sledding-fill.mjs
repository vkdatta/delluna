export const name="sledding-fill";
export const id="dl_d744362eca973be7f8c9";
export const url=new URL("../icons/leisure/sports/sledding/sledding-fill.svg?v=082cb094454ed4ec218c3876641dcae1085658353bf58d050b868176c4328746",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
