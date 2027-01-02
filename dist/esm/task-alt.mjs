export const name="task-alt";
export const id="dl_f1e515adfd23863b22fa";
export const url=new URL("../icons/ui/selection-controls/task-alt/task-alt.svg?v=63095028b93b2946c46bd1a4e3d2bb9651138d6c82ae4d8c052f31ddaf5b6cbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
