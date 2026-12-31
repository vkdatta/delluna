export const name="skip-forward-circle-bold";
export const id="dl_cf3b68dc8dbbc3f45e0e";
export const url=new URL("../icons/media/playback-controls/skip-forward-circle/skip-forward-circle-bold.svg?v=c3a72215f493ea3e7ac5738750d5a1ae93757e7cb33c9baddebc60b49a4d70b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
