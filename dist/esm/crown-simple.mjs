export const name="crown-simple";
export const id="dl_f8bf7087f323477b8eb0";
export const url=new URL("../icons/leisure/fashion/crown-simple/crown-simple.svg?v=92c321e08723d78bd3ea45e37cfc587dbe386f00c7f08bd4fb691166c6bf36c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
