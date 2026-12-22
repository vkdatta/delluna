export const name="assistant-device";
export const id="dl_a9fdc8dc3086b76ce267";
export const url=new URL("../icons/development/ai-robots/assistant-device/assistant-device.svg?v=362d5ed46152c47f46a756751ec3ca63b466339dbae3e707c7f9379f68a790e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
