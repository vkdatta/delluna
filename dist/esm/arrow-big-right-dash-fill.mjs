export const name="arrow-big-right-dash-fill";
export const id="dl_9dc5f3e62db04da0ae85";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right-dash/arrow-big-right-dash-fill.svg?v=aea8303625b03c3146a8b5eebbcf9895c2f5afc252d5a0c1dc7e026224396935",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
