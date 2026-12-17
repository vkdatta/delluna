export const name="line-segments-thin";
export const id="dl_afcc121d35184a0984d7";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-segments/line-segments-thin.svg?v=cca7ab3a08c773a7a3a7695cfddc9514dd3fd6913c0bbf6401e132b80c27fc1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
