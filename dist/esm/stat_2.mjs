export const name="stat_2";
export const id="dl_62801cdd67ef7b5deee1";
export const url=new URL("../icons/data-charts/charts/stat_2/stat_2.svg?v=11e9b7774ebd45c5785cbd840ad08ab96dffe08cd9a9d0c16c2eb2a4081fd3ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
