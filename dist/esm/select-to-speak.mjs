export const name="select-to-speak";
export const id="dl_e61fc6788c515e3333e4";
export const url=new URL("../icons/ui/selection-controls/select-to-speak/select-to-speak.svg?v=8bf733718fd95b398c304d417f638ca4c0ec485533d90b3f7308bee76ac00b46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
