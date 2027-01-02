export const name="team-dashboard";
export const id="dl_0e16e6313b88d3bedd5b";
export const url=new URL("../icons/people/groups-community/team-dashboard/team-dashboard.svg?v=d6fcd597ed135eca3d8cbe8b30df8f3552d4b985e6da3dbf176b9e3d8b4ea709",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
