export const name="bug_report-fill";
export const id="dl_646859928797f4486880";
export const url=new URL("../icons/development/code/bug_report/bug_report-fill.svg?v=06f3af4d0f3ead58053d42c738a854dd05687683205eba3965ced4a11bd70fd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
