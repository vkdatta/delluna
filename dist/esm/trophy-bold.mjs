export const name="trophy-bold";
export const id="dl_a2cfce4ac1aa1ab29bb8";
export const url=new URL("../icons/leisure/sports/trophy/trophy-bold.svg?v=a0f8974d38f1ea17839a756a0d6584fa672fc70332d9376486b4f7f715d1af65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
