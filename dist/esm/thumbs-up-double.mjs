export const name="thumbs-up-double";
export const id="dl_9ded4301bd517b86c726";
export const url=new URL("../icons/people/hands-gestures/thumbs-up-double/thumbs-up-double.svg?v=ba3785395661a0783c3fe8d61f37e4fd6d47eddac9880979751b7b46757fb8fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
