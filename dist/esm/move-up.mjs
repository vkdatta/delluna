export const name="move-up";
export const id="dl_be4d838600edceace23d";
export const url=new URL("../icons/mobile/gestures-sensors/move-up/move-up.svg?v=2a631071086e654d2e28bd5d82f6b2ee94ae3105398370d34fe58c5156fb4b3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
