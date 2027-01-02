export const name="light-group-2";
export const id="dl_cb038403cf708aba21ff";
export const url=new URL("../icons/people/groups-community/light-group-2/light-group-2.svg?v=9748cbad916f326a55b9a37987ee6e3fa09b91be3df3c79ded05bf10f2bb80e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
