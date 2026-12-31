export const name="copy-thin";
export const id="dl_09b51f90e5914c67992b";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/copy/copy-thin.svg?v=e4d64f35981f40ece7513668df5405277802bef64031650563ece7010748b751",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
