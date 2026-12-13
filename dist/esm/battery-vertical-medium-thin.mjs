export const name="battery-vertical-medium-thin";
export const id="dl_051f5750e48340a8a448";
export const url=new URL("../icons/mobile/battery/battery-vertical-medium/battery-vertical-medium-thin.svg?v=21615ab924accdb03c33037492ce6d676b155a7fdd548460bc7ae4c216d04b58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
