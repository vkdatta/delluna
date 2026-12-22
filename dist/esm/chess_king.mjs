export const name="chess_king";
export const id="dl_65349d011ceb425a9aa5";
export const url=new URL("../icons/icons/chess_king/chess_king.svg?v=be1a14d945ca1d7d5d59cc974389fea068c87f647e44bdcd768f090c33d25267",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
