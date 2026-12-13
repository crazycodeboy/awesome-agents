// Search uses the same scenarios as the homepage. Both languages stay searchable.
function matchesAgent(book,item,query,group=''){
  if(group && item.group!==group)return false
  const scenarios=book.discover.filter(x=>x.ids.includes(item.id))
  const tasks=book.cards.filter(x=>x.links.includes(item.id))
  const words=[item.id,item.name,item.nameEn,...item.use,...item.start,...item.region,...item.cost,
    ...scenarios.flatMap(x=>[...x.label,...x.terms]),...tasks.flatMap(x=>x.job)]
  return words.join(' ').toLowerCase().includes(query.trim().toLowerCase())
}

// Module exports
export {matchesAgent}
