export const name="do-not-disturb-on-total-silence-fill";
export const id="dl_08917a857a57bba95538";
export const url=new URL("../icons/ui/status-alerts/do-not-disturb-on-total-silence/do-not-disturb-on-total-silence-fill.svg?v=a9355f04d63645af369a092e93e94866a5ee6928fdddb0303adc4058614915ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
