export const name="nest_wifi_pro_2";
export const id="dl_4d1236d55b9a10c79ece";
export const url=new URL("../icons/smart-home/nest-devices/nest_wifi_pro_2/nest_wifi_pro_2.svg?v=3a704352db56895c8e1f5c09972d5b4aa067b694c8a9a17e1c2366df1c36aec7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
