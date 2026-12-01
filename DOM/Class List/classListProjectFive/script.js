const dropdown = document.querySelectorAll(".midAccord h3");

dropdown.forEach((item, index)=>{
  item.addEventListener("click", () => {
    item.nextElementSibling.classList.toggle("active");
  });
        }  )                
  
                      
    
  
