export const name="position_top_right-fill";
export const id="dl_fcc9bd4763840495fa93";
export const url=new URL("../icons/arrows/straight/position_top_right/position_top_right-fill.svg?v=f848c1f70dd1fe8acf572002ae790d161df9457bcc0f28c4327c0feded7bb018",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
