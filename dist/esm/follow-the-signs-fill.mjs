export const name="follow-the-signs-fill";
export const id="dl_4594e82bd1837152bcd5";
export const url=new URL("../icons/symbols/flags-signs/follow-the-signs/follow-the-signs-fill.svg?v=140bd46a3bad5b6ecab85ff2070d82c3400e938e867a5d5109aa3f521e5a0248",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
