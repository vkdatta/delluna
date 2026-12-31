export const name="expand-stack";
export const id="dl_c1cfff52c47759a04de9";
export const url=new URL("../icons/arrows/expand-collapse/expand-stack/expand-stack.svg?v=043fb6236954d57b972fc0023f564f32c44c55f152f2bf3ac5b3adf2f9517dad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
