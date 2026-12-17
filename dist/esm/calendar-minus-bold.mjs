export const name="calendar-minus-bold";
export const id="dl_39afadb26b6c4300baa4";
export const url=new URL("../icons/time/calendar-events/calendar-minus/calendar-minus-bold.svg?v=b823a16d2b23421bce94f811b69112803fc0a8166922c879e76f9ec242f4d148",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
