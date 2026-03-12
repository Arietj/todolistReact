type Props = {
  filter: "all" | "active" | "done"
  setFilter: (f: "all"|"active"|"done") => void
}

export default function Filters({ filter, setFilter }: Props) {
  return (
    <div className="filters">
      <button className={filter==="all"?"active":""} onClick={()=>setFilter("all")}>Все</button>
      <button className={filter==="active"?"active":""} onClick={()=>setFilter("active")}>Активные</button>
      <button className={filter==="done"?"active":""} onClick={()=>setFilter("done")}>Выполненные</button>
    </div>
  )
}