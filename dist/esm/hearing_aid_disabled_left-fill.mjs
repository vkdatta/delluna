export const name="hearing_aid_disabled_left-fill";
export const id="dl_f5902ef6cb2ada1c11ce";
export const url=new URL("../icons/media/audio-devices-volume/hearing_aid_disabled_left/hearing_aid_disabled_left-fill.svg?v=4cfe8e61e3cfbb1a18dc61adc4d2e7171e2afc372fd8cbd0ec6118d61790bbe5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
