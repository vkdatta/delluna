export const name="summarize-fill";
export const id="dl_3e344d05778ed292d8a1";
export const url=new URL("../icons/text-editing/headings-fonts/summarize/summarize-fill.svg?v=f1b3185267582426a02ed615bae289b8fd35166d21fdcbfc80234b4527d4ea41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
