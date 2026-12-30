export const name="dot-chevron-thin";
export const id="dl_ea54424196a34b0d8bb1";
export const url=new URL("../icons/delluna-chevrons-6-weights/dot-chevron/dot-chevron-thin.svg?v=09955765dc3c825254cd031371d40e25a939268dee27c6621167f2868dd6ee18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
