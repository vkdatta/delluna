export const name="airplane-taxiing-fill";
export const id="dl_781f555ccf7a4809b735";
export const url=new URL("../icons/transport/air-sea/airplane-taxiing/airplane-taxiing-fill.svg?v=d04c379ac646e48fbb65f93c74a82aa0e3e13738b20ef4c03d1f9bdd0e023d23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
