export const name="online-prediction-fill";
export const id="dl_9ce4d5d7788ea62cabb8";
export const url=new URL("../icons/development/code/online-prediction/online-prediction-fill.svg?v=8f7ad7f430315f74bb54c5ab12709206844387bf88b560588d53f7917eefa138",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
