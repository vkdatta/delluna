export const name="team-dashboard-fill";
export const id="dl_4c9cf9bdf7f56f00c95f";
export const url=new URL("../icons/people/groups-community/team-dashboard/team-dashboard-fill.svg?v=13d5a4b29d7b09c18cf86d485fe93b6aa0389c8fa5ae80dc2d7dc88657469187",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
