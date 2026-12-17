export const name="arrow-line-right-thin";
export const id="dl_cb22d40c809e4be3a356";
export const url=new URL("../icons/arrows/straight/arrow-line-right/arrow-line-right-thin.svg?v=39e0f84fdd252f308e0c927d7bcbd12019265dbb76cf9a28c36615323cdfd7d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
