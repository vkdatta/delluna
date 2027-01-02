export const name="titlecase-fill";
export const id="dl_9cda9acb3884350b9f40";
export const url=new URL("../icons/text-editing/headings-fonts/titlecase/titlecase-fill.svg?v=1b74e45328eaf520768128ea79d51ec04dfed718bf8ec095c879d83b56f862d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
