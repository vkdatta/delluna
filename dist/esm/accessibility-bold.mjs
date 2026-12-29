export const name="accessibility-bold";
export const id="dl_2031769ed5d34472a1be";
export const url=new URL("../icons/icons/accessibility/accessibility-bold.svg?v=495e0c4317ca4a5de44de980568582a243907bee3612f558b729005eee31a34c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
