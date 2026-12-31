export const name="bicycle-bold";
export const id="dl_f92b8e1137f84a3a9faf";
export const url=new URL("../icons/transport/bikes-scooters/bicycle/bicycle-bold.svg?v=38416bb40c395a360b1fd397b9d6c933f5bf46d14b1c2b56e0e2ab02b5308eb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
