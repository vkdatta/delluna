export const name="arrows-out-cardinal-thin";
export const id="dl_bcc6bc7187fd4f059c69";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-cardinal/arrows-out-cardinal-thin.svg?v=4ee17d3b430ba14a2eac936f058678985bceeed0d378cee0e8bf28fcb10be39f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
