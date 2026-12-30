export const name="chevrons-left-thin";
export const id="dl_7e3a5658b0ce483d8e15";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left/chevrons-left-thin.svg?v=b395463a94f012ba2308667e553cc163b0d01117e228c863d9a58e9c7556d883",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
