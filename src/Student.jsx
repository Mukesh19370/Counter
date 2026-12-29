// function Student(props){
//     return(
//         <h2>my name is {props.name} and age is {props.age}</h2>
//     );
// }
// export default Student;

// function Student({name,age,city}){ //Destructuring method
//     return(
//         <>
//         {/* <h2>my name is {name} and age is {age} and city {city}</h2>*/}
//         <h2>Name: {name} </h2>
//         <h2>Age: {age} </h2>
//         <h2>City: {city} </h2>
//         </>
//     );
// }
// export default Student;

function Student({ skills }) {
  return (
    <ul>
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
}
export default Student;




