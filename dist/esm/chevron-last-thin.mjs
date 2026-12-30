export const name="chevron-last-thin";
export const id="dl_66fa7f2b8abe43b8a2eb";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-last/chevron-last-thin.svg?v=80c086406f6e777821a5e8e8e91cd6993052ca7bfed1292f431b7f154e4bc454",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
