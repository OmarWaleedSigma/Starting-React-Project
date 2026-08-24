export default function TabButton({ children , onSelect}) {
  console.log("button excuted")
  return (
    <li><button onClick={onSelect}>{children}</button></li>
  )
}
