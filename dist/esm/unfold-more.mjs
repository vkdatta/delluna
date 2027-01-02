export const name="unfold-more";
export const id="dl_ff69f91fa39652b0fc1f";
export const url=new URL("../icons/arrows/expand-collapse/unfold-more/unfold-more.svg?v=06ea30349db2ca0df49bc953e3decada4498e3257440625dd4c853abc60b140a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
