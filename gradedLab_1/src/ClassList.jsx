import ClassCard from "./ClassCard";

export default function ClassList({ classes, onBook}) {
  return (
    <div>
      {classes.map((item) => (
        <ClassCard key={item.name} name={item.name} trainer={item.trainer} slots={item.slots} onBook={onBook}/>
      ))}
    </div>
  );
}