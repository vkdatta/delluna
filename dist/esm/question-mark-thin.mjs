export const name="question-mark-thin";
export const id="dl_8787b10891e4432fb561";
export const url=new URL("../icons/ui/status-alerts/question-mark/question-mark-thin.svg?v=847de9fb15f82de81ecb4377ba1265ed583c4c453305b59b651858ec27a80400",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
