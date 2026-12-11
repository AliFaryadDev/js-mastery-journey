let input = document.querySelector('#input input')
let taskList = document.querySelector('#task-list')
let demoOutput = document.querySelector('.demo-output')
let demoList = document.querySelector('.demo-list')
let originalList = document.querySelector('.original-list')
let taskDeleteBtn = document.querySelector('#task-delete-btn')
let deleteModule = document.querySelector('#delete-module')
let deleteModuleBtn = document.querySelector('.delete-module-btn')
let clone = null;
let itemToDelete = null;
let cancelButton = document.querySelector('.delete-module-btn .cancel-btn')
let editModule = document.querySelector('#edit-module')
let editButton = document.querySelector('.edit-btn')
let editCancelBtn = document.querySelector('#edit-cancel-btn')
let editModuleInput = document.querySelector('#edit-module .edit-module input') 
let itemToEdit = null
let saveButton = document.querySelector('.save-btn') 
input.addEventListener('keydown', (event)=>{
  if (event.key === 'Enter'){
    clone = demoList.cloneNode(true)
    clone.querySelector(".demo-output").innerText = input.value
    originalList.append(clone)
    clone.classList.remove('hide')
    input.value = ""
    clone.querySelector('#task-delete-btn').addEventListener('click', (event)=>{
      itemToDelete = event.currentTarget.closest('.demo-list')
      deleteModule.classList.remove('hide')
    })
    clone.querySelector('.edit-btn').addEventListener('click', ()=>{
     itemToEdit = clone.querySelector('.demo-output')

      editModuleInput.value = itemToEdit.innerText
  editModule.classList.remove('hide')
})
  }
});

deleteModuleBtn.addEventListener('click', ()=>{
  itemToDelete.remove()
  deleteModule.classList.add("hide") 
})

cancelButton.addEventListener('click', (event)=>{
  deleteModule.classList.add('hide')
  event.stopPropagation()
}) 

editCancelBtn.addEventListener('click', (event)=>{
  editModule.classList.add('hide')
  event.stopPropagation()
})

saveButton.addEventListener('click', ()=>{
  itemToDelete = event.currentTarget.closest('.demo-output')
  itemToEdit.innerText = editModuleInput.value
  editModuleInput.innerText = "" 
  editModule.classList.add('hide')
})


