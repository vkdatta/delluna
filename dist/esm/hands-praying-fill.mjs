export const name="hands-praying-fill";
export const id="dl_9f1f4befa7aa4cf09717";
export const url=new URL("../icons/people/hands-gestures/hands-praying/hands-praying-fill.svg?v=dbf63b1868256ef39d906cab4fb247781e1daef1365d94ece3494074bae4fcb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
