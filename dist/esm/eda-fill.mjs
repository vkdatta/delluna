export const name="eda-fill";
export const id="dl_2bebeccd67d29fdeaff1";
export const url=new URL("../icons/development/code/eda/eda-fill.svg?v=8fa015a6f5687f888dd0c5385e2885f85efc55001367e0213e62723d3570c119",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
