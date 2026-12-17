export const name="copy-thin";
export const id="dl_09b51f90e5914c67992b";
export const url=new URL("../icons/ui/actions/copy/copy-thin.svg?v=72284de94d325c9e7b7e32653f843465f1d012adb9a09d44aa655f8a9445ef5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
