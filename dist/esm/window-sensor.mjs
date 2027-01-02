export const name="window-sensor";
export const id="dl_519f50f8363e87858202";
export const url=new URL("../icons/ui/windows-tabs/window-sensor/window-sensor.svg?v=484bab3cf071a3bd7278bcea06654a481d85c0a7a69adccadca8d8f828160b39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
