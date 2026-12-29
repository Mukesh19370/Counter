// import Student from './Student'
//  function StudentParent(){
//   return(
//     <>
//     <Student name="Mukesh" age={20} city="SDDN"/>
//     <Student name="Anurag" age={21} city="Sultanpur"/>
//     <Student name="Krishna" age={22} city="Gazipur"/>
//     </>
//   );
//  }
//  export default StudentParent;



// import Student from './Student';
// function StudentParent(){
//   const name="Mukesh Gupta";
//   const age=20;
//   const city="Lucknow";
//   return(
//     <>
//     <Student 
//     name={name}
//     age={age}
//     city={city}
//     />
//     </>
//   );
// }
// export default StudentParent;

import Student from "./Student";
function StudentParent(){
    const skills = ["HTML", "CSS", "JavaScript"];

  return(
    <>
    <Student skills={skills} />;
    </>
  );
}
export default StudentParent;