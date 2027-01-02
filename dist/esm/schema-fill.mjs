export const name="schema-fill";
export const id="dl_74acab3b5bd7a706ca4a";
export const url=new URL("../icons/development/code/schema/schema-fill.svg?v=d9ff7b9213e30afe7a65d20032ce6013f51c933b17977d8c4c885a7f61ea21c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
