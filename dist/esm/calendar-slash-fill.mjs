export const name="calendar-slash-fill";
export const id="dl_c9d15b31972f44f288c0";
export const url=new URL("../icons/time/calendar-events/calendar-slash/calendar-slash-fill.svg?v=123be7b08be6b93d6e639d1de47a6312b206f611ee7054f11de3ca4c94b4b550",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
