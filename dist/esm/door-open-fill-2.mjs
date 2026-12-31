export const name="door-open-fill-2";
export const id="dl_c58bec393dd90064bf74";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door_open/door-open-fill-2/door-open-fill-2.svg?v=09c7a068fadeeb61d417dbcbdc8d9fafdcb28c338c6529e7dceda7e3f0dcbad9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
