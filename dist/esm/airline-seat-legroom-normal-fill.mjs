export const name="airline-seat-legroom-normal-fill";
export const id="dl_da6147715645062adb40";
export const url=new URL("../icons/icons/airline-seat-legroom-normal/airline-seat-legroom-normal-fill.svg?v=0e133e937edcfa0079273223e61bdf1bc5ca10251cbd0cf63e6e4ccb8685369d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
