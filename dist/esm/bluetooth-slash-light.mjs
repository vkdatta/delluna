export const name="bluetooth-slash-light";
export const id="dl_c26418ef15cb46c9b0d5";
export const url=new URL("../icons/mobile/connectivity/bluetooth-slash/bluetooth-slash-light.svg?v=d9c53155fcd72ef4cf6efccb635dff66296e84a887353f324e76eecccc2bd706",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
