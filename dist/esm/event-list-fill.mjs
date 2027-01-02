export const name="event-list-fill";
export const id="dl_13a8ef003bdeddae98b2";
export const url=new URL("../icons/time/calendar-events/event-list/event-list-fill.svg?v=a43bb383a17a0ac2ddb871335a34bf592ad5fe0a91033b5da648f53c3d7424b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
