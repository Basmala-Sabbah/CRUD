var courseName=document.getElementById('courseName');
var courseCategory=document.getElementById('courseCategory');
var coursePrice=document.getElementById('coursePrice');
var courseDescription=document.getElementById('courseDescription');
var courseCapacity =document.getElementById('courseCapacity');
var addbtn=document.getElementById('click');

var currindex=0;
var isNameValid=false;
var isCatValid=false;
var isPriValid=false;
var isDesValid=false;
var isCapacityisValid=false;

function checkinputs()
{
   if(isNameValid &&isCapacityisValid&& isCatValid&&isDesValid&&isPriValid)
   {
      addbtn.removeAttribute('disabled')
   }
   else
   {
      addbtn.setAttribute('disabled' ,'disabled');
   }
}

var courses;
if(JSON.parse(localStorage.getItem('courses'))===null)
{
   courses=[];
}
else
{
  courses=JSON.parse(localStorage.getItem('courses'));
}
displyData();

addbtn.onclick= function (e){
    e.preventDefault();
    addCourse();
    resetInput();
    displyData();
    
   console.log(course);
 }

 //Add course
 function addCourse(){
    var course={
        courseName:courseName.value,
        courseCategory:courseCategory.value,
        coursePrice:coursePrice.value,
        courseDescription:courseDescription.value,
        courseCapacity:courseCapacity.value,
    }
   courses.push(course);
   localStorage.setItem('courses',JSON.stringify(courses));
   Swal.fire({
      position: "center",
      icon: "success",
      title: "course added successfully",
      showConfirmButton: false,
      timer: 1500
    });
    
 }

 //rest input
 function resetInput(){
    courseName.value='';
    courseCategory.value='';
    coursePrice.value='';
    courseDescription.value='';
    courseCapacity.value=''; 
 }


 //read courses.
 function displyData(){
    var result="";
    for(var i=0;i<courses.length;i++)
    {
       result+=`   
       <tr>
        <td>${i+1}</td>
        <td>${courses[i].courseName}</td>
        <td>${courses[i].courseCategory}</td>
        <td>${courses[i].coursePrice}</td>
        <td>${courses[i].courseDescription}</td>
        <td>${courses[i].courseCapacity}</td>
        <td><button class="btn btn-info" onclick="getcourse(${i})"> update</button></td>
        <td><button class="btn btn-danger" onclick="deletco(${i})"> Delete</button></td>

       </tr> 
       
    `
    }

   document.getElementById('data').innerHTML=result;

}

//delete all
var Delete=document.getElementById('deleteBtn');
Delete.onclick=function (){
   Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
         courses=[];
         localStorage.setItem('courses',JSON.stringify(courses));
         document.getElementById('data').innerHTML='';
         Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      }
    });
  
   
}



//delet courses.
 function deletco(index){
   Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
         courses.splice(index,1);
         localStorage.setItem('courses',JSON.stringify(courses));
         displyData();
         Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      }
    });
  
  
 }



//search
document.getElementById('search').onkeyup=function(){
   console.log(document.getElementById('search').value);
   var result="";
   for(var i=0;i<courses.length;i++){
      if(courses[i].courseName.toLowerCase().includes(document.getElementById('search').value.toLowerCase()))
      {
         result+=`
       <tr>
        <td>${i+1}</td>
        <td>${courses[i].courseName}</td>
        <td>${courses[i].courseCategory}</td>
        <td>${courses[i].coursePrice}</td>
        <td>${courses[i].courseDescription}</td>
        <td>${courses[i].courseCapacity}</td>
        <td><button class="btn btn-info" onclick="getcourse(${i})"> update</button></td>
        <td><button class="btn btn-danger" onclick="deletco(${i})"> Delete</button></td>

       </tr> 
       
    `
    }

   document.getElementById('data').innerHTML=result;
   }
  

}




document.getElementById('update').style.display='none';

//update

function getcourse(index){
   var course=courses[index];
   currindex=index;
   courseName.value=course.courseName;
   courseCategory.value=course.courseCategory;
   coursePrice.value=course.coursePrice;
   courseDescription.value=course.courseDescription;
   courseCapacity.value=course.courseCapacity;


   document.getElementById('update').style.display='inline';
   addbtn.style.display='none';

}

document.getElementById('update').onclick=function(e){
   e.preventDefault();

    var course={
      courseName:courseName.value,
      courseCategory:courseCategory.value,
      coursePrice:coursePrice.value,
      courseDescription:courseDescription.value,
      courseCapacity:courseCapacity.value,
    }

    courses[currindex].courseName=course.courseName;
    courses[currindex].courseCategory=course.courseCategory;
    courses[currindex].coursePrice=course.coursePrice;
    courses[currindex].courseDescription=course.courseDescription;
    courses[currindex].courseCapacity=course.courseCapacity;
    localStorage.setItem('courses',JSON.stringify(courses));
    Swal.fire({
      position: "center",
      icon: "success",
      title: "course updated successfully",
      showConfirmButton: false,
      timer: 1500
    });

   displyData();
   document.getElementById('update').style.display='none';
   addbtn.style.display='inline';
   resetInput();

}






//validation
var namealert=document.getElementById('nameAlert');
namealert.style.display='none';
courseName.onkeyup=function(){
   var pattern=/^[A-Z][a-z]{2,10}$/
   if(pattern.test(courseName.value))
   { isNameValid=true;
      if(courseName.classList.contains('is-invalid'))
      {
         courseName.classList.replace('is-invalid','is-valid')
      }
      courseName.classList.add('is-valid')
      namealert.style.display='none';
   }
   else
   {
      isNameValid=false;
      namealert.style.display='block';
      if(courseName.classList.contains('is-valid'))
         {
            courseName.classList.replace('is-valid','is-invalid')
         }
         courseName.classList.add('is-invalid')
   }

   
   checkinputs();
}



var catalert=document.getElementById('CatAlert');
catalert.style.display='none';
courseCategory.onkeyup=function(){
   var pattern=/^[A-Z][a-z]{2,20}$/
   if(pattern.test(courseCategory.value))
   { isCatValid=true;
      if(courseCategory.classList.contains('is-invalid'))
      {
         courseCategory.classList.replace('is-invalid','is-valid')
      }
      courseCategory.classList.add('is-valid')
      catalert.style.display='none';
   }
   else
   {
      isCatValid=false;
      catalert.style.display='block';
      if(courseCategory.classList.contains('is-valid'))
         {
            courseCategory.classList.replace('is-valid','is-invalid')
         }
         courseCategory.classList.add('is-invalid')
   }

   
   checkinputs();
}


var prialert=document.getElementById('PriAlert');
prialert.style.display='none';
coursePrice.onkeyup=function(){
   var pattern=/^[0-9]{3,4}$/
   if(pattern.test(coursePrice.value)&&coursePrice.value>=100)
   {   isPriValid=true;
      if(coursePrice.classList.contains('is-invalid'))
      {
         coursePrice.classList.replace('is-invalid','is-valid')
      }
      coursePrice.classList.add('is-valid')
      prialert.style.display='none';
   }
   else
   {
      isPriValid=false;
      prialert.style.display='block';
      if(coursePrice.classList.contains('is-valid'))
         {
            coursePrice.classList.replace('is-valid','is-invalid')
         }
         coursePrice.classList.add('is-invalid')
   }

   
   checkinputs();
}






courseDescription.onkeyup=function(){
   var pattern=/^[A-Z][A-Za-z0-9\s]{2,120}$/
   if(pattern.test(courseDescription.value))
   { isDesValid=true;
      if(courseDescription.classList.contains('is-invalid'))
      {
         courseDescription.classList.replace('is-invalid','is-valid')
      }
      courseDescription.classList.add('is-valid')
   }
   else
   {
      isDesValid=false;
      if(courseDescription.classList.contains('is-valid'))
         {
            courseDescription.classList.replace('is-valid','is-invalid')
         }
         courseDescription.classList.add('is-invalid')
   }

  checkinputs();
}




courseCapacity.onkeyup=function(){
   var pattern=/^[0-9]{2,3}$/
   if(pattern.test(courseCapacity.value))
   {   isCapacityisValid=true;
      if(courseCapacity.classList.contains('is-invalid'))
      {
         courseCapacity.classList.replace('is-invalid','is-valid')
      }
      courseCapacity.classList.add('is-valid')
   }
   else
   {
      isCapacityisValid=false;
      if(courseCapacity.classList.contains('is-valid'))
         {
            courseCapacity.classList.replace('is-valid','is-invalid')
         }
         courseCapacity.classList.add('is-invalid')
   }

   
   checkinputs();
}