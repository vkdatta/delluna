export const name="question-mark-bold";
export const id="dl_f5bc536a2c90420a91d8";
export const url=new URL("../icons/ui/status-alerts/question-mark/question-mark-bold.svg?v=f2255812dcdfd029ad767216a7f0b361e4e51e2c2ffc53db008232191b085206",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
