export const name="prompt-suggestion";
export const id="dl_925391acb5f4aa7b3b7d";
export const url=new URL("../icons/development/ai-robots/prompt-suggestion/prompt-suggestion.svg?v=acfbfa46feebca7b0582cb7557ab0330212115b8faefdcf705b2a70e16d1ed8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
