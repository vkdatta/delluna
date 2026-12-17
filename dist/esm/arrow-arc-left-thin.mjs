export const name="arrow-arc-left-thin";
export const id="dl_f11664ef750d4cd6a9ff";
export const url=new URL("../icons/arrows/straight/arrow-arc-left/arrow-arc-left-thin.svg?v=02aee02d00ab94a653104d663af7d4ac963597b86b4fb58dc55455ccc38fc8da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
