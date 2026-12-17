export const name="fork-knife-thin";
export const id="dl_4bc8a1e443d64483b3cb";
export const url=new URL("../icons/development/version-control/fork-knife/fork-knife-thin.svg?v=632514af804bf0bc479740f9d7fd9cac33fd3c1116350f82aeac482d6aa7a125",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
