export const name="neurology";
export const id="dl_9c1773782245835e6ad5";
export const url=new URL("../icons/health-medical/medical-care/neurology/neurology.svg?v=3c66f7821e9b3ef8fcbac8cd6b34fcdfd0d90f6d8cfe798c2ffd0c68acb43463",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
