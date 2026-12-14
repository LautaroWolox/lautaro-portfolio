// Based on Claude Code's date-series proposal; corrected UTC, event filtering and return type.
export function summarizeDays(rows:{day:string,event:string,total:number}[],days:number,today:string):{day:string,total:number}[]{
 if(!Number.isInteger(days)||days<1||days>90||!/^\d{4}-\d{2}-\d{2}$/.test(today))throw new RangeError('Invalid date range')
 const end=new Date(today+'T00:00:00Z')
 if(!Number.isFinite(end.getTime())||end.toISOString().slice(0,10)!==today)throw new RangeError('Invalid UTC date')
 const totals=new Map<string,number>()
 for(const row of rows){if(row.event!=='page_view')continue;const n=Number(row.total);if(Number.isSafeInteger(n)&&n>=0)totals.set(row.day,(totals.get(row.day)??0)+n)}
 return Array.from({length:days},(_,i)=>{const d=new Date(end);d.setUTCDate(end.getUTCDate()-days+1+i);const day=d.toISOString().slice(0,10);return {day,total:totals.get(day)??0}})
}
