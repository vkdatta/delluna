export const name="bluetooth-light";
export const id="dl_91cd7e1727f94e45ae87";
export const url=new URL("../icons/mobile/connectivity/bluetooth/bluetooth-light.svg?v=79f4ca5daa6ec3f400a5dbcc25645ce35913fc73e542bd4d35dca7130fbc558e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
