export const name="skip-back";
export const id="dl_225d363e782945239698";
export const url=new URL("../icons/media/playback-controls/skip-back/skip-back.svg?v=76ba33ec1dd0b22fe65d56a4318fd4e66f4dee0995e0699bd5d681a13750d1eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
