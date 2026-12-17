export const name="battery_android_frame_question";
export const id="dl_ef32a601a92e0d1e9154";
export const url=new URL("../icons/mobile/battery/battery_android_frame_question/battery_android_frame_question.svg?v=8a6f647c372bfec9a58e3e26a560785df7b0659ce0808fa2ac288b90ebbb9210",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
