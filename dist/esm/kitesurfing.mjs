export const name="kitesurfing";
export const id="dl_62f1488039d0f4167551";
export const url=new URL("../icons/leisure/sports/kitesurfing/kitesurfing.svg?v=22318164dd20074226825d3ee3ec0681b6684c34ca7193404fd753b9f6c0fdec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
