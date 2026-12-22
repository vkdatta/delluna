export const name="question-mark";
export const id="dl_8a32c35432174493b936";
export const url=new URL("../icons/ui/status-alerts/question-mark/question-mark.svg?v=74b780ed771a478161c04088ca8ca5a232749491cf71ecd9402122bfabf11781",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
